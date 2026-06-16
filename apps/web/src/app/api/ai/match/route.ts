// apps/web/src/app/api/ai/match/route.ts
import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { creator, submission, supporters } = await req.json();

    const systemPrompt = `You are VoiceForge's Matching Engine. Your job is to rank potential supporters (NGOs, mentors, funders, collaborators) for a creator based on alignment of interests, sectors, and support type.

Return only valid JSON. Be analytical, fair, and focus on genuine fit — not surface-level keyword matching.`;

    const userPrompt = `Given this creator and their submission, rank the following supporters by match quality and explain why.

Creator: ${JSON.stringify(creator)}
Submission: ${JSON.stringify(submission)}
Potential Supporters: ${JSON.stringify(supporters)}

Return JSON:
{
  "matches": [
    {
      "supporterId": "string",
      "matchScore": number (0-100),
      "matchReason": "2-sentence explanation of why this is a good match",
      "suggestedSupportType": "MENTORSHIP|FUNDING|COLLABORATION|EQUIPMENT|TRAINING|NETWORK",
      "suggestedMessage": "A 2-sentence intro message the creator could send"
    }
  ]
}

Order by matchScore descending. Include only supporters with score >= 40.`;

    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      messages: [{ role: "user", content: userPrompt }],
      system: systemPrompt,
    });

    const raw = response.content[0].type === "text" ? response.content[0].text : "";
    const result = JSON.parse(raw.replace(/```json|```/g, "").trim());

    return NextResponse.json({ data: result.matches });
  } catch (err) {
    console.error("AI match error:", err);
    return NextResponse.json({ error: "Matching failed" }, { status: 500 });
  }
}
