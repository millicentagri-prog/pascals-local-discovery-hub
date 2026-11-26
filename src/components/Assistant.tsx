import { useEffect, useRef, useState } from "react";
import { MapPin, MessageSquare, Mic, Send } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { askAssistant } from "@/lib/assistant.functions";
import { useLang } from "./LanguageProvider";
import { VoiceAssistant } from "./VoiceAssistant";
import { Button } from "./ui/button";

type Msg = { role: "user" | "assistant"; content: string };
type Tab = "chat" | "voice" | "location";

export function Assistant({ topic }: { topic: string }) {
  const { t, info, tr } = useLang();
  const ask = useServerFn(askAssistant);
  const [tab, setTab] = useState<Tab>("chat");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [busy, setBusy] = useState(false);
  const [audio, setAudio] = useState<string | undefined>();
  const [audioError, setAudioError] = useState(false);
  const active = useRef(true);
  useEffect(() => { active.current = true; return () => { active.current = false; }; }, []);

  async function send(text: string, speak = false) {
    const clean = text.trim();
    if (!clean || busy) return;
    const next = [...messages, { role: "user" as const, content: clean }];
    setMessages(next);
    setBusy(true);
    try {
      const result = await ask({ data: { language: info.name, topic, messages: next.slice(-20), speak } });
      if (!active.current) return;
      setMessages([...next, { role: "assistant", content: result.reply }]);
      setAudio(result.audio ? `data:${result.mime ?? "audio/wav"};base64,${result.audio}` : undefined);
      setAudioError(result.audioError ?? false);
    } catch {
      if (active.current) setMessages([...next, { role: "assistant", content: tr("Sorry, something went wrong. Please try again.") }]);
    } finally {
      if (active.current) setBusy(false);
    }
  }

  const tabs: { id: Tab; label: string; icon: typeof Mic }[] = [
    { id: "chat", label: t.chat, icon: MessageSquare },
    { id: "voice", label: t.voice, icon: Mic },
    { id: "location", label: t.location, icon: MapPin },
  ];

  return (
    <section className="rounded-3xl border border-border bg-card/80 p-3 shadow-glow backdrop-blur" aria-label="Pascals Tech AI Assistant">
      <div role="tablist" className="grid grid-cols-3 gap-1 rounded-2xl bg-muted p-1">
        {tabs.map(({ id, label, icon: Icon }) => (
          <Button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}
            className={`flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-2 text-xs font-semibold transition sm:text-sm ${tab === id ? "bg-brand text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
            <Icon className="size-4 shrink-0" /> <span className="truncate">{label}</span>
          </Button>
        ))}
      </div>
      <div className="p-2 pt-3">
        {tab === "chat" && <Chat messages={messages} busy={busy} onSend={(m) => send(m)} />}
        {tab === "voice" && <>
          <VoiceAssistant topic={topic} busy={busy} reply={[...messages].reverse().find(m => m.role === "assistant")?.content} audio={audio} onHeard={m => send(m, true)} />
          {audioError && <p role="status" className="text-sm text-muted-foreground">{tr("Audio is temporarily unavailable; your reply is shown below.")}</p>}
        </>}
        {tab === "location" && <Location topic={topic} />}
      </div>
    </section>
  );
}

function Bubbles({ messages, busy }: { messages: Msg[]; busy: boolean }) {
  const { tr } = useLang();
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [messages, busy]);
  return (
    <div className="flex max-h-80 min-h-40 flex-col gap-2 overflow-y-auto pr-1" aria-live="polite">
      {messages.length === 0 && <p className="m-auto text-center text-sm text-muted-foreground">👋 Pascals Tech AI Assistant</p>}
      {messages.map((m, i) => (
        <div key={i} className={m.role === "user" ? "ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-brand px-3 py-2 text-sm text-primary-foreground" : "max-w-[90%] text-sm leading-relaxed text-foreground"}>
          {m.content}
        </div>
      ))}
      {busy && <div className="flex gap-1 py-2" aria-label={tr("Typing")}><span className="size-2 animate-bounce rounded-full bg-primary" /><span className="size-2 animate-bounce rounded-full bg-primary [animation-delay:120ms]" /><span className="size-2 animate-bounce rounded-full bg-primary [animation-delay:240ms]" /></div>}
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
          className="min-h-11 min-w-0 flex-1 rounded-full border border-input bg-background px-4 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring" />
        <Button type="submit" disabled={busy || !text.trim()} aria-label={t.send} className="flex size-11 items-center justify-center rounded-full bg-brand text-primary-foreground disabled:opacity-50">
          <Send className="size-4" />
        </Button>
      </form>
    </div>
  );
}

function Location({ topic }: { topic: string }) {
  const { t, tr } = useLang();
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
      <Button onClick={locate} className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand font-semibold text-primary-foreground">
        <MapPin className="size-5" /> {loading ? "…" : t.findMe}
      </Button>
      {err && <p className="text-sm text-destructive">{tr(err)}</p>}
      {pos && (
        <>
          <p className="text-center text-xs text-muted-foreground">{pos.lat.toFixed(5)}, {pos.lng.toFixed(5)}</p>
          <iframe title={tr("Map of your location")} className="h-64 w-full rounded-2xl border border-border"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${pos.lng - d},${pos.lat - d},${pos.lng + d},${pos.lat + d}&layer=mapnik&marker=${pos.lat},${pos.lng}`} />
          <a target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/${encodeURIComponent(query)}/@${pos.lat},${pos.lng},14z`}
            className="flex min-h-11 items-center justify-center rounded-full border border-border text-sm font-semibold text-primary">
            {tr(query)} {tr("near me")} ↗
          </a>
        </>
      )}
    </div>
  );
}
