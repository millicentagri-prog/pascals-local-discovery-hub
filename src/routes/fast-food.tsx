import { createFileRoute } from "@tanstack/react-router";
import { UtensilsCrossed } from "lucide-react";
import { StoreList } from "@/components/StoreList";
import { FAST_FOOD } from "@/lib/stores";
import { AppShell } from "@/components/AppShell";
import { useLang } from "@/components/LanguageProvider";

export const Route = createFileRoute("/fast-food")({
  head: () => ({
    meta: [
      { title: "Fast Food Assistant — Pascals Tech AI Assistant" },
      { name: "description", content: "Ask about menus, combos, allergens, orders and the nearest fast food branch." },
      { property: "og:title", content: "Fast Food Assistant — Pascals Tech AI Assistant" },
      { property: "og:description", content: "Ask about menus, combos, allergens, orders and the nearest fast food branch." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});


function Page() {
  const { t, tr } = useLang();
  return (
    <AppShell topic="Fast Food Restaurant">
      <div>
        <UtensilsCrossed className="size-10 text-primary" aria-hidden />
        <h1 className="mt-3 text-3xl font-bold"><span className="text-brand">{t.fastfood}</span></h1>
        <p className="mt-2 text-muted-foreground">{tr("Help for customers at KFC, McDonald's, Steers, Debonairs Pizza, Wimpy and Mugg & Bean. Ask the assistant below.")}</p>
      </div>
      <StoreList stores={FAST_FOOD} kind="fast-food" />
    </AppShell>
  );
}
