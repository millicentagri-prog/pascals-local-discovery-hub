import { createFileRoute } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useLang } from "@/components/LanguageProvider";

export const Route = createFileRoute("/retail")({
  head: () => ({
    meta: [
      { title: "Retail Assistant — Pascals Tech" },
      { name: "description", content: "Ask about groceries, products, prices, specials, delivery and returns at South African stores." },
      { property: "og:title", content: "Retail Assistant — Pascals Tech" },
      { property: "og:description", content: "Ask about groceries, products, prices, specials, delivery and returns at South African stores." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const items = [["Find a product", "Ask which aisle or store has what you need."], ["Prices & specials", "Check typical prices and current promotions."], ["Delivery & collection", "Learn about options like Checkers Sixty60 and click-and-collect."], ["Returns & loyalty", "Get help with exchanges, refunds and rewards cards."]];

function Page() {
  const { t } = useLang();
  return (
    <AppShell topic="Retail">
      <div>
        <ShoppingCart className="size-10 text-primary" aria-hidden />
        <h1 className="mt-3 text-3xl font-bold"><span className="text-brand">{t.retail}</span></h1>
        <p className="mt-2 text-muted-foreground">Help for shoppers at stores like Shoprite, Checkers, Pick n Pay, Woolworths, Boxer, Game and Makro. Ask the assistant below.</p>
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
