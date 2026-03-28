import { NextRequest, NextResponse } from "next/server";
import { callGroq, noKeyMessage } from "@/lib/groq";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { storyId = "rbi-policy", storyLabel = "RBI Monetary Policy" } = body;

    const prediction = await callGroq({
      max_tokens:  400,
      temperature: 0.6,
      messages: [
        {
          role: "system",
          content: `You are a senior ET financial analyst who tracks ongoing Indian business stories.
Given a story, predict the 3 most likely next developments with specific timelines and figures.

Respond ONLY with valid JSON:
{
  "predictions": [
    {
      "timeframe": "Next 2–4 weeks",
      "headline": "Short prediction headline",
      "reasoning": "1–2 sentence explanation with specific data/triggers to watch",
      "probability": "High|Medium|Low"
    },
    {
      "timeframe": "1–3 months",
      "headline": "...",
      "reasoning": "...",
      "probability": "..."
    },
    {
      "timeframe": "3–6 months",
      "headline": "...",
      "reasoning": "...",
      "probability": "..."
    }
  ],
  "keyTrigger": "The single most important data point or event to watch that will determine the story's direction",
  "analystTake": "One contrarian or unconventional perspective from a senior analyst"
}`,
        },
        {
          role: "user",
          content: `Story being tracked: "${storyLabel}" (ID: ${storyId})

Predict the next 3 developments for this ongoing Indian business story.`,
        },
      ],
    });

    const clean  = prediction.replace(/```json|```/g, "").trim();
    const result = JSON.parse(clean);
    return NextResponse.json(result);

  } catch (err: unknown) {
    if (err instanceof Error && err.message === "NO_KEY") {
      return NextResponse.json({
        predictions: null,
        error: noKeyMessage("Story Arc AI predictions"),
      });
    }
    console.error("[/api/story]", err);
    return NextResponse.json({ predictions: null, error: "Prediction unavailable." });
  }
}
