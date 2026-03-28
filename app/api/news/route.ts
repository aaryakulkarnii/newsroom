import { NextRequest, NextResponse } from "next/server";
import { callGroq, noKeyMessage } from "@/lib/groq";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { persona = "investor", interests = [] } = body;

    const insight = await callGroq({
      max_tokens:  220,
      temperature: 0.8,
      messages: [
        {
          role: "system",
          content: `You are a sharp financial advisor AI for the Economic Times of India.
Generate a personalized daily market signal for a ${persona}.
Focus areas: ${(interests as string[]).join(", ")}.
Rules: 2–3 sentences max. Mention real market trends. Be specific and actionable.
Format: One bold signal phrase, then explanation. Use Indian financial context (₹, crore, lakh, bps).`,
        },
        {
          role: "user",
          content: "Generate today's personalized market signal for me.",
        },
      ],
    });

    return NextResponse.json({ insight });

  } catch (err: unknown) {
    if (err instanceof Error && err.message === "NO_KEY") {
      return NextResponse.json({ insight: noKeyMessage("AI market signal") });
    }
    console.error("[/api/news]", err);
    return NextResponse.json({ insight: null });
  }
}
