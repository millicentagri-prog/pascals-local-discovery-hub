import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { LANGUAGES, translate } from "./i18n";
import { MAX_AUDIO_BYTES } from "./voice";

const Input = z.object({
  language: z.string().max(40),
  topic: z.string().max(40),
  mode: z.enum(["reply", "transcribe", "speech"]).default("reply"),
  speak: z.boolean().default(false),
  audio: z.string().max(Math.ceil(MAX_AUDIO_BYTES * 4 / 3) + 4).optional(),
  mime: z.enum(["audio/webm", "audio/ogg", "audio/mp4", "audio/wav", "audio/mpeg", "audio/x-m4a"]).optional(),
  text: z.string().max(6000).optional(),
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(2000) })).max(30).default([]),
});

const SYSTEM = `You are Pascals Tech AI Assistant ("Innovating Computation"), a friendly customer-service assistant for South African retail stores and fast food restaurants.
Help with product availability, prices, promotions, branches, hours, delivery, returns, loyalty, menus and dietary preferences.
This is a demo prototype without live stock or prices: clearly distinguish examples and suggest confirming with the store. Prices are in Rand (R). Never certify allergens or Halaal status; confirm with the branch.
Keep answers short (2–5 sentences), warm and practical, in plain text.
Use fluent, idiomatic South African language with correct grammar, spelling and cultural register. Preserve proper names. Do not mix in English unless a brand or conventional borrowed term requires it. If uncertain about a term, clarify rather than inventing it.`;

type Result = { reply: string; audio?: string; mime?: string; audioError?: boolean };
export const askAssistant = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Input.parse(d))
  .handler(async ({ data }): Promise<Result> => {
    const info = LANGUAGES.find(l => l.name === data.language && l.code !== "sasl");
    if (!info) throw new Error("Unsupported spoken language");
    const { generateResponse, generateSpeech, transcribeAudio } = await import("@lovable.dev/ai-gateway");
    if (data.mode === "transcribe") {
      if (!data.audio || !data.mime) throw new Error("Missing audio");
      const bytes = Uint8Array.from(atob(data.audio), c => c.charCodeAt(0));
      if (bytes.length === 0 || bytes.length > MAX_AUDIO_BYTES) throw new Error("Invalid recording size");
      const result = await transcribeAudio({
        model: "openai/gpt-transcribe", file: new File([bytes], `recording.${data.mime.split("/")[1]}`, { type: data.mime }),
        prompt: `A South African customer speaking ${info.name}. Transcribe the actual speech faithfully in its original language. Keep brand names. Do not translate or invent words during silence.`,
      });
      return { reply: (typeof result === "string" ? result : result.text).trim() };
    }
    let reply = data.text ?? "";
    if (data.mode === "reply") {
      try {
        const res = await generateResponse({
          model: "openai/gpt-6.1-sol",
          instructions: `${SYSTEM}\nThe customer is on the "${data.topic}" section. Always reply in ${info.name}, whatever language they write in.`,
          input: data.messages.map(m => ({ role: m.role, content: m.content })),
        });
        reply = res.output?.flatMap(item => item.type === "message" ? item.content.flatMap(c => c.type === "output_text" ? [c.text] : []) : []).join("\n").trim() || translate(info.code, "Sorry, something went wrong. Please try again.");
      } catch (error) { console.error("Assistant request failed", error); throw new Error("Assistant unavailable"); }
    }
    if (!data.speak && data.mode !== "speech") return { reply };
    if (!reply) throw new Error("Missing reply");
    try {
      const speech = await generateSpeech({
        model: "google/gemini-2.5-flash-tts",
        contents: [{ role: "user", parts: [{ text: `Read the following exactly in fluent ${info.name}, using accurate South African pronunciation, a warm customer-service voice and a natural pace. Do not translate, add introductions, or switch languages.\n${reply}` }] }],
        generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } } },
      });
      const blob = await speech.blob();
      const bytes = new Uint8Array(await blob.arrayBuffer());
      let binary = "";
      for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
      return { reply, audio: btoa(binary), mime: speech.contentType };
    } catch (error) {
      console.error("Speech request failed", error);
      return { reply, audioError: true };
    }
  });
