// lib/groq.ts
// ─────────────────────────────────────────────────────────────
//  Free AI via Groq — llama-3.3-70b-versatile
//  Sign up FREE (no card): https://console.groq.com
// ─────────────────────────────────────────────────────────────

export const GROQ_MODEL   = "llama-3.3-70b-versatile";
export const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

export interface GroqMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface GroqOptions {
  messages:     GroqMessage[];
  max_tokens?:  number;
  temperature?: number;
}

/** Throws Error("NO_KEY") if env var missing; throws descriptive Error on API failure. */
export async function callGroq(options: GroqOptions): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey || apiKey === "your_groq_api_key_here") throw new Error("NO_KEY");

  const res = await fetch(GROQ_API_URL, {
    method: "POST",
    headers: {
      "Content-Type":  "application/json",
      "Authorization": `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model:       GROQ_MODEL,
      max_tokens:  options.max_tokens  ?? 1024,
      temperature: options.temperature ?? 0.7,
      messages:    options.messages,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Groq ${res.status}: ${body}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? "";
}

/** Helper: returns a user-friendly message when key is missing. */
export function noKeyMessage(feature: string): string {
  return `⚠️ **AI key not configured** — ${feature} needs a Groq API key.\n\n**To enable:**\n1. Get a free key at [console.groq.com](https://console.groq.com) (no credit card)\n2. Copy \`.env.example\` → \`.env.local\`\n3. Set \`GROQ_API_KEY=your_key\`\n4. Restart the dev server\n\nAll other features work without a key using mock data.`;
}
