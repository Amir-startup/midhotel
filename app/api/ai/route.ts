import { NextResponse } from "next/server";
import { askMidHotelConsultant, type ChatTurn } from "@/lib/gemini-consultant";
import type { Language } from "@/lib/data";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      message?: string;
      lang?: Language;
      history?: ChatTurn[];
    };
    const lang: Language = body.lang ?? "ru";
    const history = Array.isArray(body.history) ? body.history : [];
    console.log(`[MidHotel /api/ai] lang=${lang} msg="${(body.message ?? "").slice(0, 80)}"`);
    const result = await askMidHotelConsultant(
      body.message ?? "",
      lang,
      history
    );
    console.log(`[MidHotel /api/ai] provider=${result.provider}`);
    return NextResponse.json(result);
  } catch (err) {
    console.error("[MidHotel /api/ai] Error:", err);
    return NextResponse.json(
      { reply: "MidHotel AI Консультант готов помочь вам.", provider: "fallback" },
      { status: 200 }
    );
  }
}
