import { createFileRoute } from "@tanstack/react-router";
import { Info } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useLang } from "@/components/LanguageProvider";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Pascals Tech AI Assistant" },
      { name: "description", content: "Who we are and the customer-service problem Pascals Tech AI Assistant solves." },
      { property: "og:title", content: "About Pascals Tech AI Assistant" },
      { property: "og:description", content: "Who we are and the customer-service problem Pascals Tech AI Assistant solves." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const items = [["Our mission", "Fast, accurate, friendly help for every South African customer."], ["The problem", "Long waits, busy staff and limited language support frustrate customers."], ["Our solution", "An AI assistant with chat, voice and GPS store finder in 11 spoken languages."], ["Our team", "Londiwe Gavu, Nobukho Mbalane, Sisipho Maxhwele, Cwenga Millicent Maqekeza, Ayabonga Mbatula."]];

function Page() {
  const { t, tr } = useLang();
  return (
    <AppShell topic="About">
      <div>
        <Info className="size-10 text-primary" aria-hidden />
        <h1 className="mt-3 text-3xl font-bold"><span className="text-brand">{t.about}</span></h1>
        <p className="mt-2 text-muted-foreground">{tr('Pascals Tech AI Assistant is a South African tech team building an AI customer-service assistant. Shoppers often wait in long queues, struggle to find staff, or cannot get answers in their home language. Our assistant gives instant help 24/7.')}</p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {items.map((i) => (
          <li key={tr(i[0] ?? "")} className="rounded-2xl border border-border bg-card p-4">
            <p className="font-display font-semibold">{tr(i[0] ?? "")}</p>
            <p className="mt-1 text-sm text-muted-foreground">{i[0] === "Our team" ? i[1] : tr(i[1] ?? "")}</p>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
