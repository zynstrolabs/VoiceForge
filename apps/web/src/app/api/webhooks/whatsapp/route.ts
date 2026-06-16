// apps/web/src/app/api/webhooks/whatsapp/route.ts
// Handles incoming WhatsApp messages as submission gateway

import { NextRequest, NextResponse } from "next/server";

const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN;

// WhatsApp webhook verification
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    return new NextResponse(challenge, { status: 200 });
  }
  return new NextResponse("Forbidden", { status: 403 });
}

// Incoming messages
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const entry = body?.entry?.[0];
    const changes = entry?.changes?.[0];
    const value = changes?.value;
    const messages = value?.messages;

    if (!messages?.length) return NextResponse.json({ status: "ok" });

    for (const message of messages) {
      const from = message.from; // phone number
      const type = message.type; // text, audio, video, document

      if (type === "text") {
        await handleTextSubmission(from, message.text.body);
      } else if (type === "audio") {
        await handleAudioSubmission(from, message.audio.id);
      } else if (type === "video") {
        await handleVideoSubmission(from, message.video.id);
      }
    }

    return NextResponse.json({ status: "ok" });
  } catch (err) {
    console.error("WhatsApp webhook error:", err);
    return NextResponse.json({ error: "Webhook error" }, { status: 500 });
  }
}

async function handleTextSubmission(phone: string, text: string) {
  // TODO:
  // 1. Find or create user by phone number
  // 2. Parse submission intent from text (keyword-based or NLP)
  // 3. Create a pending Submission record
  // 4. Trigger AI analysis
  // 5. Reply to user via WhatsApp API with their profile link
  console.log(`Text submission from ${phone}: ${text}`);
}

async function handleAudioSubmission(phone: string, mediaId: string) {
  // TODO:
  // 1. Download audio via WhatsApp media API
  // 2. Upload to Cloudinary
  // 3. Run Whisper transcription
  // 4. Create Submission record with transcript
  // 5. Trigger AI analysis
  // 6. Reply confirming submission
  console.log(`Audio submission from ${phone}, media: ${mediaId}`);
}

async function handleVideoSubmission(phone: string, mediaId: string) {
  console.log(`Video submission from ${phone}, media: ${mediaId}`);
}
