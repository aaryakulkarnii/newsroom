import { NextRequest, NextResponse } from "next/server";
import { callGroq, noKeyMessage } from "@/lib/groq";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { article, duration = "90" } = body;

    if (!article || typeof article !== "string") {
      return NextResponse.json({ script: null, error: "article text is required" }, { status: 400 });
    }

    const raw = await callGroq({
      max_tokens:  1500,
      temperature: 0.5,
      messages: [
        {
          role: "system",
          content: `You are a broadcast journalist and video producer for ET Now (Economic Times TV channel).
Create a ${duration}-second video script from the given article.

Respond ONLY with valid JSON — no markdown fences, no explanation, just the raw JSON object:
{
  "title": "Catchy broadcast headline (max 10 words)",
  "duration": "${duration} seconds",
  "thumbnail": "Single emoji representing the story",
  "tags": ["tag1", "tag2", "tag3", "tag4"],
  "segments": [
    {"time": "0–15s",  "text": "Opening narration — hook the viewer", "visual": "Specific animation/graphic description"},
    {"time": "15–35s", "text": "Core facts and numbers", "visual": "Data visualization description"},
    {"time": "35–55s", "text": "Context and implications", "visual": "Contextual graphic"},
    {"time": "55–75s", "text": "Expert angle or counterpoint", "visual": "Quote card or expert graphic"},
    {"time": "75–${duration}s", "text": "Takeaway and what to watch", "visual": "Forward-looking graphic with key metric"}
  ]
}

Make narration punchy and specific. Visuals must be achievable with motion graphics. Use Indian financial context.`,
        },
        {
          role: "user",
          content: `Create a video script for this article:\n\n${article}`,
        },
      ],
    });

    const clean  = raw.replace(/```json|```/g, "").trim();
    const script = JSON.parse(clean);
    return NextResponse.json({ script });

  } catch (err: unknown) {
    if (err instanceof Error && err.message === "NO_KEY") {
      return NextResponse.json({ script: null, error: noKeyMessage("AI Video Studio") });
    }
    console.error("[/api/video]", err);
    // Return null so the UI gracefully falls back to the mock script
    return NextResponse.json({ script: null, error: "Script generation failed. Showing sample script." });
  }
}
