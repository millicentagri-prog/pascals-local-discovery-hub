import { createFileRoute, Link } from "@tanstack/react-router";
import { Info, ShoppingCart, UtensilsCrossed } from "lucide-react";
import logo from "@/assets/pascals-tech-logo.jpg.asset.json";
import { AppShell } from "@/components/AppShell";
import { useLang } from "@/components/LanguageProvider";

export const Route = createFileRoute("/app")({
  head: () => ({
    meta: [
      { title: "Pascals Tech AI Assistant — Welcome" },
      { name: "description", content: "AI customer-service assistant for South African retail and fast food, with voice, chat and GPS in all official languages." },
      { property: "og:title", content: "Pascals Tech AI Assistant" },
      { property: "og:description", content: "Voice, chat and store finder for SA shoppers in 11 languages." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { t } = useLang();
  const buttons = [
    { to: "/about" as const, label: t.about, icon: Info },
    { to: "/retail" as const, label: t.retail, icon: ShoppingCart },
    { to: "/fast-food" as const, label: t.fastfood, icon: UtensilsCrossed },
  ];
  return (
    <AppShell topic="Home" showBack={false}>
      <div className="flex flex-col items-center text-center">
        <img src={logo.url} alt="Pascals Tech — Innovating Computation" className="w-56 rounded-3xl shadow-glow sm:w-64" />
        <h1 className="mt-6 text-3xl font-bold sm:text-4xl"><span className="text-brand">{t.welcome}</span></h1>
        <p className="mt-3 max-w-md text-muted-foreground">{t.intro}</p>
      </div>
      <nav className="grid gap-3 sm:grid-cols-3" aria-label="Sections">
        {buttons.map(({ to, label, icon: Icon }) => (
          <Link key={to} to={to} className="flex min-h-16 items-center justify-center gap-2 rounded-2xl border border-border bg-card px-4 font-display font-semibold transition hover:-translate-y-0.5 hover:border-primary hover:shadow-glow">
            <Icon className="size-5 text-primary" /> {label}
          </Link>
        ))}
      </nav>
    </AppShell>
  );
}
