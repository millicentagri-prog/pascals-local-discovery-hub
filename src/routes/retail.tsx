import { createFileRoute } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";
import { StoreList } from "@/components/StoreList";
import { RETAIL } from "@/lib/stores";
import { AppShell } from "@/components/AppShell";
import { useLang } from "@/components/LanguageProvider";

export const Route = createFileRoute("/retail")({
  head: () => ({
    meta: [
      { title: "Retail Assistant — Pascals Tech AI Assistant" },
      { name: "description", content: "Ask about groceries, products, prices, specials, delivery and returns at South African stores." },
      { property: "og:title", content: "Retail Assistant — Pascals Tech AI Assistant" },
      { property: "og:description", content: "Ask about groceries, products, prices, specials, delivery and returns at South African stores." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});


function Page() {
  const { t, tr } = useLang();
  return (
    <AppShell topic="Retail">
      <div>
        <ShoppingCart className="size-10 text-primary" aria-hidden />
        <h1 className="mt-3 text-3xl font-bold"><span className="text-brand">{t.retail}</span></h1>
        <p className="mt-2 text-muted-foreground">{tr('Help for shoppers at stores like Shoprite, Checkers, Pick n Pay, Woolworths, Boxer, Game and Makro. Ask the assistant below.')}</p>
      </div>
      <StoreList stores={RETAIL} kind="retail" />
    </AppShell>
  );
}
