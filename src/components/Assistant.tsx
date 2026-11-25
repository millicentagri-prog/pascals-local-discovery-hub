import { useEffect, useRef, useState } from "react";
import { MapPin, MessageSquare, Mic, MicOff, Send, Volume2 } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { askAssistant } from "@/lib/assistant.functions";
import { useLang } from "./LanguageProvider";

type Msg = { role: "user" | "assistant"; content: string };
type Tab = "chat" | "voice" | "location";

export function Assistant({ topic }: { topic: string }) {
  const { t, info } = useLang();
  const ask = useServerFn(askAssistant);
  const [tab, setTab] = useState<Tab>("chat");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [busy, setBusy] = useState(false);

  async function send(text: string, speak = false) {
    const clean = text.trim();
    if (!clean || busy) return;
    const next = [...messages, { role: "user" as const, content: clean }];
    setMessages(next);
    setBusy(true);
    try {
      const { reply } = await ask({ data: { language: info.name, topic, messages: next.slice(-20) } });
      setMessages([...next, { role: "assistant", content: reply }]);
      if (speak) speakText(reply, info.speech);
    } catch {
      setMessages([...next, { role: "assistant", content: "Sorry, something went wrong. Please try again." }]);
    } finally {
      setBusy(false);
    }
  }

  const tabs: { id: Tab; label: string; icon: typeof Mic }[] = [
    { id: "chat", label: t.chat, icon: MessageSquare },
    { id: "voice", label: t.voice, icon: Mic },
    { id: "location", label: t.location, icon: MapPin },
  ];

  return (
    <section className="rounded-3xl border border-border bg-card/80 p-3 shadow-glow backdrop-blur" aria-label="Pascals Tech assistant">
      <div role="tablist" className="grid grid-cols-3 gap-1 rounded-2xl bg-muted p-1">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}
            className={`flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-2 text-xs font-semibold transition sm:text-sm ${tab === id ? "bg-brand text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
            <Icon className="size-4 shrink-0" /> <span className="truncate">{label}</span>
          </button>
        ))}
      </div>
      <div className="p-2 pt-3">
        {tab === "chat" && <Chat messages={messages} busy={busy} onSend={(m) => send(m)} />}
        {tab === "voice" && <Voice messages={messages} busy={busy} onHeard={(m) => send(m, true)} />}
        {tab === "location" && <Location topic={topic} />}
      </div>
    </section>
  );
}

function speakText(text: string, lang: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const voices = window.speechSynthesis.getVoices();
  const base = lang.split("-")[0]!;
  const v = voices.find((x) => x.lang === lang) ?? voices.find((x) => x.lang.startsWith(base)) ?? voices.find((x) => x.lang === "en-ZA");
  if (v) { u.voice = v; u.lang = v.lang; } else u.lang = lang;
  window.speechSynthesis.speak(u);
}

function Bubbles({ messages, busy }: { messages: Msg[]; busy: boolean }) {
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [messages, busy]);
  return (
    <div className="flex max-h-80 min-h-40 flex-col gap-2 overflow-y-auto pr-1" aria-live="polite">
      {messages.length === 0 && <p className="m-auto text-center text-sm text-muted-foreground">👋 Pascals Tech AI</p>}
      {messages.map((m, i) => (
        <div key={i} className={m.role === "user" ? "ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-brand px-3 py-2 text-sm text-primary-foreground" : "max-w-[90%] text-sm leading-relaxed text-foreground"}>
          {m.content}
        </div>
      ))}
      {busy && <div className="flex gap-1 py-2" aria-label="Typing"><span className="size-2 animate-bounce rounded-full bg-primary" /><span className="size-2 animate-bounce rounded-full bg-primary [animation-delay:120ms]" /><span className="size-2 animate-bounce rounded-full bg-primary [animation-delay:240ms]" /></div>}
      <div ref={end} />
    </div>
  );
}

function Chat({ messages, busy, onSend }: { messages: Msg[]; busy: boolean; onSend: (m: string) => void }) {
  const { t } = useLang();
  const [text, setText] = useState("");
  return (
    <div className="flex flex-col gap-3">
      <Bubbles messages={messages} busy={busy} />
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); onSend(text); setText(""); }}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder={t.placeholder} aria-label={t.placeholder}
          className="min-h-11 flex-1 rounded-full border border-input bg-background px-4 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring" />
        <button type="submit" disabled={busy || !text.trim()} aria-label={t.send} className="flex size-11 items-center justify-center rounded-full bg-brand text-primary-foreground disabled:opacity-50">
          <Send className="size-4" />
        </button>
      </form>
    </div>
  );
}

type Rec = { lang: string; interimResults: boolean; start: () => void; stop: () => void; onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null; onend: (() => void) | null; onerror: (() => void) | null };

function Voice({ messages, busy, onHeard }: { messages: Msg[]; busy: boolean; onHeard: (m: string) => void }) {
  const { t, info } = useLang();
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(true);
  const rec = useRef<Rec | null>(null);

  useEffect(() => {
    const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
    if (!(w.SpeechRecognition ?? w.webkitSpeechRecognition)) setSupported(false);
  }, []);

  function toggle() {
    if (listening) { rec.current?.stop(); return; }
    const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Ctor) return;
    const r = new Ctor();
    r.lang = info.speech;
    r.interimResults = false;
    r.onresult = (e) => { const said = e.results[0]?.[0]?.transcript; if (said) onHeard(said); };
    r.onend = () => setListening(false);
    r.onerror = () => setListening(false);
    rec.current = r;
    setListening(true);
    r.start();
  }

  const last = [...messages].reverse().find((m) => m.role === "assistant");
  return (
    <div className="flex flex-col items-center gap-4 py-4 text-center">
      <button onClick={toggle} disabled={!supported || busy} aria-label={listening ? t.listening : t.tapToTalk}
        className={`flex size-24 items-center justify-center rounded-full bg-brand text-primary-foreground shadow-glow disabled:opacity-50 ${listening ? "animate-pulse-ring" : ""}`}>
        {listening ? <MicOff className="size-9" /> : <Mic className="size-9" />}
      </button>
      <p className="font-semibold">{busy ? "…" : listening ? t.listening : t.tapToTalk}</p>
      {!supported && <p className="text-sm text-muted-foreground">Voice input needs Chrome, Edge or Safari. You can still use the chat board.</p>}
      {last && (
        <div className="w-full rounded-2xl bg-muted p-3 text-left text-sm">
          <p>{last.content}</p>
          <button onClick={() => speakText(last.content, info.speech)} className="mt-2 flex min-h-11 items-center gap-1 text-primary"><Volume2 className="size-4" /> Play</button>
        </div>
      )}
    </div>
  );
}

function Location({ topic }: { topic: string }) {
  const { t } = useLang();
  const [pos, setPos] = useState<{ lat: number; lng: number } | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const query = topic === "Fast Food Restaurant" ? "fast food" : topic === "Retail" ? "supermarket" : "shopping centre";

  function locate() {
    if (!navigator.geolocation) { setErr("GPS is not available on this device."); return; }
    setLoading(true); setErr(null);
    navigator.geolocation.getCurrentPosition(
      (p) => { setPos({ lat: p.coords.latitude, lng: p.coords.longitude }); setLoading(false); },
      () => { setErr("Location permission was denied. Please allow location access and try again."); setLoading(false); },
      { enableHighAccuracy: true, timeout: 15000 },
    );
  }

  const d = 0.02;
  return (
    <div className="flex flex-col gap-3">
      <button onClick={locate} className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand font-semibold text-primary-foreground">
        <MapPin className="size-5" /> {loading ? "…" : t.findMe}
      </button>
      {err && <p className="text-sm text-destructive">{err}</p>}
      {pos && (
        <>
          <p className="text-center text-xs text-muted-foreground">{pos.lat.toFixed(5)}, {pos.lng.toFixed(5)}</p>
          <iframe title="Map of your location" className="h-64 w-full rounded-2xl border border-border"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${pos.lng - d},${pos.lat - d},${pos.lng + d},${pos.lat + d}&layer=mapnik&marker=${pos.lat},${pos.lng}`} />
          <a target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/${encodeURIComponent(query)}/@${pos.lat},${pos.lng},14z`}
            className="flex min-h-11 items-center justify-center rounded-full border border-border text-sm font-semibold text-primary">
            {query} near me ↗
          </a>
        </>
      )}
    </div>
  );
}
