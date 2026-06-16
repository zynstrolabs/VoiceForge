// apps/web/src/app/api/ai/analyze/route.ts
import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { submissionId, type, content, userProfile } = await req.json();

    if (!content || !type) {
      return NextResponse.json({ error: "Missing content or type" }, { status: 400 });
    }

    const systemPrompt = `You are VoiceForge's AI Skill Coach — a warm, encouraging, world-class mentor who specializes in identifying raw talent and helping people grow, especially those from underserved communities.

Your job is to analyze a creator's submission and return structured JSON feedback that:
1. Celebrates genuine strengths (be specific, not generic)
2. Gives 2-3 concrete, actionable improvements
3. Suggests real, free learning resources
4. Recommends next steps that are achievable
5. Scores different dimensions of their work

Be encouraging but honest. If a 10-year-old submitted this, adjust your language. Always keep in mind that this person may never have had feedback before — make it count.

ALWAYS respond with valid JSON only. No markdown, no preamble.`;

    const userPrompt = `Analyze this ${type} submission and return a JSON object with this exact structure:

{
  "clarityScore": number (0-100),
  "impactScore": number (0-100),
  "originalityScore": number (0-100),
  "skillScore": number (0-100),
  "overallScore": number (0-100),
  "strengths": ["specific strength 1", "specific strength 2", "specific strength 3"],
  "improvements": ["concrete improvement 1", "concrete improvement 2"],
  "resources": [
    { "title": "Resource Name", "url": "https://...", "type": "video|article|course|tool" }
  ],
  "nextSteps": ["achievable step 1", "achievable step 2", "achievable step 3"],
  "suggestedSectors": ["sector1", "sector2"],
  "suggestedSupport": ["MENTORSHIP|FUNDING|COLLABORATION|TRAINING|NETWORK"],
  "personalizedMessage": "A warm 2-3 sentence message directly to this creator"
}

Creator profile: ${JSON.stringify(userProfile || {})}
Submission type: ${type}
Content: ${content}`;

    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1500,
      messages: [{ role: "user", content: userPrompt }],
      system: systemPrompt,
    });

    const raw = response.content[0].type === "text" ? response.content[0].text : "";
    const analysis = JSON.parse(raw.replace(/```json|```/g, "").trim());

    // TODO: Save analysis to DB via Prisma
    // await prisma.aIAnalysis.upsert({ where: { submissionId }, ... })

    return NextResponse.json({ data: analysis });
  } catch (err) {
    console.error("AI analyze error:", err);
    return NextResponse.json({ error: "Analysis failed" }, { status: 500 });
  }
}
