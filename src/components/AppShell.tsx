import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowLeft, Globe, ChevronDown } from "lucide-react";
import logo from "@/assets/pascals-tech-logo.jpg.asset.json";
import { LANGUAGES } from "@/lib/i18n";
import { useLang } from "./LanguageProvider";
import { Assistant } from "./Assistant";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem } from "./ui/dropdown-menu";

export function AppShell({ children, topic, showBack = true }: { children: ReactNode; topic: string; showBack?: boolean }) {
  const { lang, setLang, t, tr } = useLang();
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4 pb-10">
      <header className="flex items-center justify-between gap-3 py-4 max-sm:flex-wrap">
        {showBack ? (
          <Link to="/app" className="flex min-h-11 items-center gap-2 rounded-full px-3 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" /> {t.back}
          </Link>
        ) : (
          <Link to="/app" className="flex items-center gap-2">
            <img src={logo.url} alt="Pascals Tech logo" className="size-10 rounded-lg object-cover" />
            <span className="max-w-48 font-display text-sm font-semibold">Pascals Tech <span className="text-brand">AI Assistant</span></span>
          </Link>
        )}
        <div className="flex items-center gap-2">
          <Link to="/about" className="flex min-h-11 items-center rounded-full border border-border px-4 text-sm font-semibold text-primary">{t.about}</Link>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="min-h-11 rounded-full bg-card px-3" aria-label={t.language}>
                <Globe className="size-4 text-primary" aria-hidden /> {t.language} <ChevronDown aria-hidden />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="max-h-[75dvh] overflow-y-auto">
              <DropdownMenuRadioGroup value={lang} onValueChange={(value) => { const selected = LANGUAGES.find(l => l.code === value); if (selected) setLang(selected.code); }}>
                {LANGUAGES.map(l => <DropdownMenuRadioItem key={l.code} value={l.code} className="min-h-10">{l.name}</DropdownMenuRadioItem>)}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-6">
        {children}
        {lang === "sasl" && <p role="status" className="text-sm text-muted-foreground">{tr("South African Sign Language is a visual language. Sign-language interpretation is not available in this prototype; text remains in English.")}</p>}
        <Assistant key={`${lang}:${topic}`} topic={topic} />
      </main>
    </div>
  );
}
