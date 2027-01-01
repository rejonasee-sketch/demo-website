// Web chat channel. Official WhatsApp / Instagram webhooks can later be added
// as sibling functions that call the same generateReply().
import { generateReply } from "../lib/engine.mjs";
import business from "../../public/data/business.json" with { type: "json" };

const json = (body, status = 200) => Response.json(body, { status });

export default async (req) => {
  if (req.method !== "POST") return json({ error: "Use POST" }, 405);
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return json({ error: "GEMINI_API_KEY is not set in Netlify." }, 500);
  let body;
  try { body = await req.json(); } catch { return json({ error: "Bad request" }, 400); }
  try {
    const reply = await generateReply({ business, messages: body?.messages, apiKey, model: process.env.GEMINI_MODEL || undefined });
    return json({ reply });
  } catch (e) {
    console.error(e);
    const msg = e.status === 429 ? "Too many messages right now. Please try again shortly."
      : "Sorry, I could not answer just now. Please try again.";
    return json({ error: msg, code: e.status ?? 500 }, 502);
  }
};

export const config = { path: "/api/chat" };
