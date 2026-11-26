import { Link } from "@tanstack/react-router";
import { useLang } from "./LanguageProvider";
import type { Store } from "@/lib/stores";

export function StoreList({ stores, kind }: { stores: Store[]; kind: "retail" | "fast-food" }) {
  const { tr } = useLang();
  const groups = [...new Set(stores.map((s) => s.category))];
  return (
    <div className="flex flex-col gap-5">
      {groups.map((g) => (
        <section key={g}>
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">{tr(g)}</h2>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {stores.filter((s) => s.category === g).map((s) => (
              <li key={s.slug}>
                {kind === "retail" ? (
                  <Link to="/retail/$store" params={{ store: s.slug }} className="flex min-h-16 items-center gap-2 rounded-2xl border border-border bg-card p-3 font-display font-semibold transition hover:border-primary hover:shadow-glow">
                    <span aria-hidden className="text-xl">{s.emoji}</span> {s.name}
                  </Link>
                ) : (
                  <Link to="/fast-food/$brand" params={{ brand: s.slug }} className="flex min-h-16 items-center gap-2 rounded-2xl border border-border bg-card p-3 font-display font-semibold transition hover:border-primary hover:shadow-glow">
                    <span aria-hidden className="text-xl">{s.emoji}</span> {s.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
