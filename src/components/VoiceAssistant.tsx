import { useEffect, useRef, useState } from "react";
import { Mic, MicOff, Upload, Volume2 } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { askAssistant } from "@/lib/assistant.functions";
import { audioToBase64, recordingMime, validAudioSize } from "@/lib/voice";
import { useLang } from "./LanguageProvider";
import { Button } from "./ui/button";

export function VoiceAssistant({ topic, busy, reply, audio, onHeard }: {
  topic: string; busy: boolean; reply: string | undefined; audio: string | undefined;
  onHeard: (text: string) => Promise<void>;
}) {
  const { t, tr, info, lang } = useLang();
  const ask = useServerFn(askAssistant);
  const [listening, setListening] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mounted = useRef(true);
  const player = useRef<HTMLAudioElement>(null);
  const upload = useRef<HTMLInputElement>(null);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (timer.current) clearTimeout(timer.current);
      if (recorder.current?.state === "recording") { recorder.current.onstop = null; recorder.current.stop(); }
      stream.current?.getTracks().forEach(track => track.stop());
    };
  }, []);

  async function transcribe(blob: Blob) {
    if (!validAudioSize(blob.size)) { setError("Audio recordings must be smaller than 8 MB."); return; }
    setProcessing(true); setError(null);
    try {
      const raw = blob.type.split(";")[0];
      const mime = raw === "audio/webm" || raw === "audio/ogg" || raw === "audio/mp4" || raw === "audio/wav" || raw === "audio/mpeg" || raw === "audio/x-m4a" ? raw : "audio/wav";
      const { reply: transcript } = await ask({ data: { mode: "transcribe", language: info.name, topic, audio: await audioToBase64(blob), mime } });
      if (!mounted.current) return;
      if (!transcript) { setError("No speech detected. Please try again."); return; }
      await onHeard(transcript);
    } catch { if (mounted.current) setError("Sorry, something went wrong. Please try again."); }
    finally { if (mounted.current) setProcessing(false); }
  }

  async function toggle() {
    if (listening) { recorder.current?.stop(); return; }
    setError(null); setProcessing(true);
    try {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
        setError("Recording is unavailable here. Upload an audio recording instead."); return;
      }
      const media = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      if (!mounted.current) { media.getTracks().forEach(track => track.stop()); return; }
      stream.current = media;
      const mime = recordingMime(type => MediaRecorder.isTypeSupported(type));
      const rec = new MediaRecorder(media, mime ? { mimeType: mime } : undefined);
      recorder.current = rec;
      const chunks: Blob[] = [];
      rec.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
      rec.onstop = () => {
        if (timer.current) clearTimeout(timer.current);
        media.getTracks().forEach(track => track.stop());
        setListening(false);
        if (mounted.current) void transcribe(new Blob(chunks, { type: rec.mimeType }));
      };
      rec.onerror = () => { media.getTracks().forEach(track => track.stop()); setListening(false); setError("Sorry, something went wrong. Please try again."); };
      rec.start(); setListening(true);
      timer.current = setTimeout(() => { if (rec.state === "recording") rec.stop(); }, 60000);
    } catch {
      stream.current?.getTracks().forEach(track => track.stop());
      setError("Allow microphone access in your browser settings, then try again.");
    } finally { if (mounted.current) setProcessing(false); }
  }

  async function play() {
    setError(null);
    if (audio && player.current) { try { await player.current.play(); } catch { setError("Audio could not be played. Press Play to try again."); } return; }
    if (!reply) return;
    setProcessing(true);
    try {
      const result = await ask({ data: { mode: "speech", text: reply, language: info.name, topic } });
      if (result.audio && player.current) { player.current.src = `data:${result.mime ?? "audio/wav"};base64,${result.audio}`; await player.current.play(); }
      else setError("Audio is temporarily unavailable; your reply is shown below.");
    } catch { setError("Audio could not be played. Press Play to try again."); }
    finally { setProcessing(false); }
  }

  useEffect(() => {
    if (audio && player.current) void player.current.play().catch(() => setError("Audio could not be played. Press Play to try again."));
  }, [audio]);

  return (
    <div className="flex flex-col items-center gap-4 py-4 text-center">
      <Button onClick={() => void toggle()} disabled={lang === "sasl" || busy || processing} aria-label={listening ? tr("Stop recording") : t.tapToTalk}
        className={`size-24 rounded-full bg-brand text-primary-foreground shadow-glow [&_svg]:size-9 ${listening ? "motion-safe:animate-pulse-ring" : ""}`}>
        {listening ? <MicOff /> : <Mic />}
      </Button>
      <p className="font-semibold">{busy || processing ? tr("Processing…") : listening ? t.listening : t.tapToTalk}</p>
      <Button variant="outline" onClick={() => upload.current?.click()} disabled={lang === "sasl" || busy || processing || listening} className="min-h-11 rounded-full"><Upload /> {tr("Upload recording")}</Button>
      <input ref={upload} type="file" accept="audio/*" className="hidden" aria-label={tr("Upload recording")} onChange={event => { const file = event.target.files?.[0]; if (file) void transcribe(file); event.target.value = ""; }} />
      {error && <p role="alert" className="text-sm text-destructive">{tr(error)}</p>}
      <audio ref={player} src={audio} onError={() => setError("Audio could not be played. Press Play to try again.")} />
      {reply && <div className="w-full rounded-2xl bg-muted p-3 text-left text-sm"><p>{reply}</p><Button variant="ghost" onClick={() => void play()} disabled={processing || lang === "sasl"} className="mt-2 min-h-11 text-primary"><Volume2 /> {tr("Play")}</Button></div>}
    </div>
  );
}