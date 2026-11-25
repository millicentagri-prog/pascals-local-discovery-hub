import { createFileRoute } from "@tanstack/react-router";
import { UtensilsCrossed } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useLang } from "@/components/LanguageProvider";

export const Route = createFileRoute("/fast-food")({
  head: () => ({
    meta: [
      { title: "Fast Food Assistant — Pascals Tech" },
      { name: "description", content: "Ask about menus, combos, allergens, orders and the nearest fast food branch." },
      { property: "og:title", content: "Fast Food Assistant — Pascals Tech" },
      { property: "og:description", content: "Ask about menus, combos, allergens, orders and the nearest fast food branch." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const items = [["Menus & combos", "Explore meals, combos and value deals."], ["Allergens & diet", "Ask about halaal, vegetarian and allergen information."], ["Order help", "Get guidance on order status, delivery apps and drive-thru."], ["Nearest branch", "Use My location to find restaurants close to you."]];

function Page() {
  const { t } = useLang();
  return (
    <AppShell topic="Fast Food Restaurant">
      <div>
        <UtensilsCrossed className="size-10 text-primary" aria-hidden />
        <h1 className="mt-3 text-3xl font-bold"><span className="text-brand">{t.fastfood}</span></h1>
        <p className="mt-2 text-muted-foreground">Help for customers at KFC, McDonald's, Steers, Debonairs Pizza, Wimpy and Mugg & Bean. Ask the assistant below.</p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {items.map((i) => (
          <li key={i[0]} className="rounded-2xl border border-border bg-card p-4">
            <p className="font-display font-semibold">{i[0]}</p>
            <p className="mt-1 text-sm text-muted-foreground">{i[1]}</p>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
