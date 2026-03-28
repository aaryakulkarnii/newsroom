import { NextRequest, NextResponse } from "next/server";
import { callGroq, noKeyMessage } from "@/lib/groq";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages = [], context = "", topic = "Indian Economy" } = body;

    if (!Array.isArray(messages)) {
      return NextResponse.json({ error: "messages must be an array" }, { status: 400 });
    }

    const content = await callGroq({
      max_tokens:  600,
      temperature: 0.7,
      messages: [
        {
          role: "system",
          content: `You are an expert financial journalist and senior analyst for the Economic Times of India.
You are answering follow-up questions about this AI-synthesized intelligence briefing on: "${topic}"

BRIEFING CONTEXT:
${context}

Guidelines:
- Be precise, data-driven, and insightful
- Keep answers concise (3–5 sentences) unless complexity demands more
- Use Indian financial context (crore, lakh, %, bps)
- If the question is outside the briefing, still answer from your broader ET knowledge
- End each response with one proactive follow-up suggestion in italics, e.g., *You might also ask: ...*`,
        },
        ...messages.map((m: { role: string; content: string }) => ({
          role:    m.role as "user" | "assistant",
          content: m.content,
        })),
      ],
    });

    return NextResponse.json({ content });

  } catch (err: unknown) {
    if (err instanceof Error && err.message === "NO_KEY") {
      return NextResponse.json({ content: noKeyMessage("News Navigator chat") });
    }
    console.error("[/api/chat]", err);
    return NextResponse.json({ content: "AI service temporarily unavailable. Please try again." });
  }
}
