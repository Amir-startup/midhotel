import { NextResponse } from "next/server";
import { generateConciergeReply } from "@/lib/ai-engine";
import type { Language } from "@/lib/data";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      message?: string;
      lang?: Language;
    };
    const lang: Language = body.lang ?? "ru";
    const reply = generateConciergeReply(body.message ?? "", lang);
    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json(
      { reply: "MidHotel AI Concierge готов помочь вам." },
      { status: 200 }
    );
  }
}
