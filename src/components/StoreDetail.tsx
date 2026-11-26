import { useLang } from "./LanguageProvider";
import { Button } from "./ui/button";
import { useMemo, useState } from "react";
import { MapPin, Navigation } from "lucide-react";
import { DIETS, branchesFor, distanceKm, type Diet, type Store } from "@/lib/stores";

const badge: Record<string, string> = {
  "In stock": "bg-primary/15 text-primary",
  "Low stock": "bg-accent/15 text-accent",
  "Out of stock": "bg-destructive/15 text-destructive",
};

export function StoreDetail({ store, withDiets = false }: { store: Store; withDiets?: boolean }) {
  const { tr } = useLang();
  const [pos, setPos] = useState<{ lat: number; lng: number } | null>(null);
  const [gpsMsg, setGpsMsg] = useState<string | null>(null);
  const [diets, setDiets] = useState<Diet[]>([]);
  const branches = useMemo(() => {
    const b = branchesFor(store.name).map((x) => ({ ...x, km: pos ? distanceKm(pos, x) : null }));
    return pos ? b.sort((a, c) => (a.km ?? 0) - (c.km ?? 0)).slice(0, 4) : b.slice(0, 4);
  }, [store.name, pos]);
  const products = store.products.filter((p) => diets.every((d) => p.diets?.includes(d)));

  function locate() {
    if (!navigator.geolocation) { setGpsMsg("GPS is not available on this device."); return; }
    setGpsMsg("Finding you…");
    navigator.geolocation.getCurrentPosition(
      (p) => { setPos({ lat: p.coords.latitude, lng: p.coords.longitude }); setGpsMsg(null); },
      () => setGpsMsg("Location permission was denied — showing popular branches."),
      { enableHighAccuracy: true, timeout: 15000 },
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-4xl" aria-hidden>{store.emoji}</p>
        <h1 className="mt-2 text-3xl font-bold"><span className="text-brand">{store.name}</span></h1>
        <p className="text-muted-foreground">{tr(store.category)}</p>
      </div>

      <section className="rounded-3xl border border-border bg-card p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-semibold">{tr(pos ? "Branches near you" : "Branches")}</h2>
          <Button onClick={locate} className="flex min-h-11 items-center gap-1.5 rounded-full bg-brand px-4 text-sm font-semibold text-primary-foreground">
            <Navigation className="size-4" /> {tr("Use my GPS")}
          </Button>
        </div>
        {gpsMsg && <p className="mt-2 text-sm text-muted-foreground">{tr(gpsMsg)}</p>}
        <ul className="mt-3 flex flex-col gap-2">
          {branches.map((b) => (
            <li key={b.name} className="flex items-center justify-between gap-3 rounded-2xl bg-muted p-3">
              <div>
                <p className="font-semibold">{b.name}</p>
                <p className="text-xs text-muted-foreground">{b.city} · {b.hours}{b.km != null ? ` · ${b.km < 10 ? b.km.toFixed(1) : Math.round(b.km)} km` : ""}</p>
              </div>
              <a target="_blank" rel="noreferrer" aria-label={`${tr("Directions")}: ${b.name}`} href={`https://www.google.com/maps/dir/?api=1&destination=${b.lat},${b.lng}`}
                className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border text-primary"><MapPin className="size-5" /></a>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-3xl border border-border bg-card p-4">
        <h2 className="text-lg font-semibold">{tr(withDiets ? "Menu availability" : "Product availability")}</h2>
        {withDiets && (
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={tr("Dietary preferences")}>
            {DIETS.map((d) => {
              const on = diets.includes(d);
              return (
                <Button key={d} aria-pressed={on} onClick={() => setDiets(on ? diets.filter((x) => x !== d) : [...diets, d])}
                  className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${on ? "border-primary bg-brand text-primary-foreground" : "border-border text-muted-foreground"}`}>
                  {tr(d)}
                </Button>
              );
            })}
          </div>
        )}
        <ul className="mt-3 flex flex-col divide-y divide-border">
          {products.map((p) => (
            <li key={tr(p.name)} className="flex items-center justify-between gap-3 py-3">
              <div>
                <p className="font-medium">{tr(p.name)}</p>
                <p className="text-xs text-muted-foreground">R{p.price.toFixed(2)}{p.diets?.length ? ` · ${p.diets.map(tr).join(", ")}` : ""}</p>
              </div>
              <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${badge[p.availability]}`}>{tr(p.availability)}</span>
            </li>
          ))}
          {products.length === 0 && <li className="py-4 text-sm text-muted-foreground">{tr("No items match these dietary preferences.")}</li>}
        </ul>
        <p className="mt-2 text-xs text-muted-foreground">{tr("Demo data for the prototype — confirm with the store.")}</p>
      </section>
    </div>
  );
}
