import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const Input = z.object({
  language: z.string().max(40),
  topic: z.string().max(40),
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(2000) })).max(30),
});

const SYSTEM = `You are the Pascals Tech AI Assistant ("Innovating Computation"), a friendly customer-service assistant for South African retail stores (e.g. Shoprite, Checkers, Pick n Pay, Woolworths, Boxer, Game, Makro) and fast food restaurants (e.g. KFC, McDonald's, Steers, Debonairs Pizza, Wimpy, Mugg & Bean).
Help customers with: product availability and location in store, prices and promotions, store hours, delivery and collection, returns, loyalty programmes, menus, combos, allergens, order status and nearest branches.
This is a demo prototype: you have no live stock or price data, so give helpful typical guidance, clearly say when information is an example, and suggest confirming with the store. Prices are in Rand (R).
Keep answers short (2-5 sentences), warm and practical. Plain text only, no markdown.`;

export const askAssistant = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Input.parse(d))
  .handler(async ({ data }) => {
    const { generateResponse, GatewayError } = await import("@lovable.dev/ai-gateway");
    try {
      const res = await generateResponse({
        model: "openai/gpt-6.1-sol",
        instructions: `${SYSTEM}\nThe customer is on the "${data.topic}" section. ALWAYS reply in ${data.language}, whatever language they write in.`,
        input: data.messages.map((m) => ({ role: m.role, content: m.content })),
      });
      const parts: string[] = [];
      for (const item of (res.output ?? []) as Array<{ type?: string; content?: Array<{ type?: string; text?: string }> }>) {
        if (item.type !== "message") continue;
        for (const c of item.content ?? []) if (c.type === "output_text" && c.text) parts.push(c.text);
      }
      return { reply: parts.join("\n").trim() || "Sorry, I could not answer that. Please try again." };
    } catch (e) {
      console.error(e);
      if (e instanceof GatewayError && e.httpStatus === 429) return { reply: "The assistant is busy right now. Please try again in a moment." };
      if (e instanceof GatewayError && e.httpStatus === 402) return { reply: "The assistant is out of AI credits. Please top up and try again." };
      return { reply: "Sorry, something went wrong. Please try again." };
    }
  });
