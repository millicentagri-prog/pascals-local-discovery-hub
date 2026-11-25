import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowLeft, Globe, QrCode } from "lucide-react";
import logo from "@/assets/pascals-tech-logo.jpg.asset.json";
import { LANGUAGES, type LangCode } from "@/lib/i18n";
import { useLang } from "./LanguageProvider";
import { Assistant } from "./Assistant";

export function AppShell({ children, topic, showBack = true }: { children: ReactNode; topic: string; showBack?: boolean }) {
  const { lang, setLang, t } = useLang();
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4 pb-10">
      <header className="flex items-center justify-between gap-3 py-4">
        {showBack ? (
          <Link to="/app" className="flex min-h-11 items-center gap-2 rounded-full px-3 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" /> {t.back}
          </Link>
        ) : (
          <Link to="/app" className="flex items-center gap-2">
            <img src={logo.url} alt="Pascals Tech logo" className="size-10 rounded-lg object-cover" />
            <span className="font-display font-semibold">Pascals <span className="text-brand">Tech</span></span>
          </Link>
        )}
        <div className="flex items-center gap-2">
          <Link to="/about" className="flex min-h-11 items-center rounded-full border border-border px-4 text-sm font-semibold text-primary">{t.about}</Link>
          <Link to="/" aria-label="Show QR code" className="flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-primary">
            <QrCode className="size-5" />
          </Link>
          <label className="flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-3 text-sm">
            <Globe className="size-4 text-primary" aria-hidden />
            <span className="sr-only">{t.language}</span>
            <select value={lang} onChange={(e) => setLang(e.target.value as LangCode)} className="bg-transparent outline-none">
              {LANGUAGES.map((l) => <option key={l.code} value={l.code} className="bg-card">{l.name}</option>)}
            </select>
          </label>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-6">
        {children}
        <Assistant topic={topic} />
      </main>
    </div>
  );
}
