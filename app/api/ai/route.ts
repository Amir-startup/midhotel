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
    const result = await askMidHotelConsultant(
      body.message ?? "",
      lang,
      history
    );
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { reply: "MidHotel AI Консультант готов помочь вам.", provider: "fallback" },
      { status: 200 }
    );
  }
}
