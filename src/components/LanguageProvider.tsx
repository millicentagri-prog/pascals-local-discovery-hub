import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { LANGUAGES, STRINGS, type LangCode } from "@/lib/i18n";

type Ctx = { lang: LangCode; setLang: (l: LangCode) => void; t: (typeof STRINGS)["en"]; info: (typeof LANGUAGES)[number] };
const LangContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>("en");
  useEffect(() => {
    const saved = localStorage.getItem("pt-lang") as LangCode | null;
    if (saved && saved in STRINGS) setLangState(saved);
  }, []);
  const setLang = (l: LangCode) => { setLangState(l); localStorage.setItem("pt-lang", l); };
  const info = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0]!;
  return <LangContext.Provider value={{ lang, setLang, t: STRINGS[lang], info }}>{children}</LangContext.Provider>;
}

export function useLang() {
  const c = useContext(LangContext);
  if (!c) throw new Error("useLang must be inside LanguageProvider");
  return c;
}
