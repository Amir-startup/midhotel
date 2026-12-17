import { NextResponse } from "next/server";
import {
  FIRST_VISIT_DISCOUNT_PERCENT,
  LIBRARY_BOOKS,
  MANAGERS_DATA,
  NEARBY_PLACES,
  ROOMS_DATA,
  type Language,
} from "@/lib/data";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      message?: string;
      lang?: Language;
    };
    const msg = (body.message ?? "").toLowerCase();
    const lang: Language = body.lang ?? "ru";

    // Optional live OpenAI integration if OPENAI_API_KEY is configured
    const openAiKey = process.env.OPENAI_API_KEY;
    if (openAiKey) {
      try {
        const res = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${openAiKey}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [
              {
                role: "system",
                content: `You are the warm, refined AI Concierge for MidHotel (beige aesthetic, soundproof rooms -45 to -52 dB, free 1 Gbps Wi-Fi, 15% first-visit discount, separate adult/child hourly & daily pricing, private library, rooftop terrace, nearby restaurants & karaoke). Reply concisely in ${lang}.`,
              },
              { role: "user", content: body.message ?? "" },
            ],
            max_tokens: 240,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          const reply = data?.choices?.[0]?.message?.content;
          if (reply) return NextResponse.json({ reply });
        }
      } catch {
        // Fallback to built-in concierge intelligence below
      }
    }

    // Intelligent built-in concierge engine
    const sampleRoom = ROOMS_DATA[0];
    const twoAdultsOneChildDaily =
      (2 * sampleRoom.adultDailyRate + 1 * sampleRoom.childDailyRate) *
      (1 - FIRST_VISIT_DISCOUNT_PERCENT / 100);

    let reply = "";

    if (
      msg.includes("скид") ||
      msg.includes("discount") ||
      msg.includes("chegirma") ||
      msg.includes("перв") ||
      msg.includes("first")
    ) {
      reply =
        lang === "en"
          ? `First-time guests at MidHotel receive an instant ${FIRST_VISIT_DISCOUNT_PERCENT}% discount on the total stay (both hourly and daily rates). Simply keep the "First Visit" option checked in the calculator.`
          : lang === "uz"
          ? `MidHotel'ga birinchi marta kelgan mehmonlarga umumiy summadan darhol ${FIRST_VISIT_DISCOUNT_PERCENT}% chegirma beriladi (soatlik va kunlik tariflarga ham).`
          : `При первом посещении MidHotel действует мгновенная скидка ${FIRST_VISIT_DISCOUNT_PERCENT}% от общей стоимости (и на почасовое, и на посуточное проживание). В калькуляторе она применяется автоматически.`;
    } else if (
      msg.includes("цен") ||
      msg.includes("стои") ||
      msg.includes("взрос") ||
      msg.includes("ребен") ||
      msg.includes("ребён") ||
      msg.includes("price") ||
      msg.includes("adult") ||
      msg.includes("child") ||
      msg.includes("narx")
    ) {
      reply =
        lang === "en"
          ? `Adults and children have separate transparent rates! For example, in our Quiet Travertine Studio: Adult $${sampleRoom.adultDailyRate}/night ($${sampleRoom.adultHourlyRate}/hr), Child $${sampleRoom.childDailyRate}/night ($${sampleRoom.childHourlyRate}/hr). For 2 adults + 1 child with the 15% first-visit discount, 1 night is $${twoAdultsOneChildDaily.toFixed(2)}.`
          : lang === "uz"
          ? `Kattalar va bolalar uchun alohida adolatli tariflar mavjud! Masalan, Travertin Studiyada: Katta $${sampleRoom.adultDailyRate}/kun ($${sampleRoom.adultHourlyRate}/soat), Bola $${sampleRoom.childDailyRate}/kun ($${sampleRoom.childHourlyRate}/soat). 2 katta + 1 bola (15% chegirma bilan) 1 kunlik narxi $${twoAdultsOneChildDaily.toFixed(2)}.`
          : `У нас раздельные честные тарифы для взрослых и детей! Например, в «Тихой Студии Травертин»: взрослый $${sampleRoom.adultDailyRate}/сут ($${sampleRoom.adultHourlyRate}/час), ребёнок $${sampleRoom.childDailyRate}/сут ($${sampleRoom.childHourlyRate}/час). За 2 взрослых и 1 ребёнка со скидкой 15% за сутки выйдет $${twoAdultsOneChildDaily.toFixed(2)}.`;
    } else if (
      msg.includes("караок") ||
      msg.includes("рестор") ||
      msg.includes("развлеч") ||
      msg.includes("karaoke") ||
      msg.includes("restoran")
    ) {
      const places = NEARBY_PLACES.map(
        (p) => `${p.name} (${p.walkMinutes} min)`
      ).join(", ");
      reply =
        lang === "en"
          ? `Steps from MidHotel you'll find: ${places}. And when you return, our -45 to -52 dB soundproofed rooms guarantee complete silence.`
          : lang === "uz"
          ? `MidHotel yaqinida: ${places}. Qaytganingizda esa -52 dB gacha shovqin izolyatsiyali xonalarimizda to'liq sokinlik kutadi.`
          : `В 2–5 минутах пешком от MidHotel: ${places}. Вы можете отлично провести вечер рядом, а затем выспаться в полной тишине благодаря шумоизоляции до -52 дБ.`;
    } else if (
      msg.includes("библиот") ||
      msg.includes("книг") ||
      msg.includes("library") ||
      msg.includes("kutubxona")
    ) {
      reply =
        lang === "en"
          ? `Our private oak book library is open 24/7 with ${LIBRARY_BOOKS.length}+ curated titles in RU, EN, and UZ, plus free 1 Gbps Wi-Fi.`
          : lang === "uz"
          ? `Shaxsiy kutubxonamiz 24/7 ochiq: rus, ingliz va o'zbek tillaridagi kitoblar hamda bepul 1 Gbit/s Wi-Fi mavjud.`
          : `Наша отдельная библиотека с книгами открыта 24/7 — в коллекции издания на русском, английском и узбекском языках, уютные кресла и бесплатный Wi-Fi 1 Гбит/с.`;
    } else {
      const mgr = MANAGERS_DATA[0];
      reply =
        lang === "en"
          ? `I'm here to help! MidHotel offers -52 dB soundproof rooms, free 1 Gbps Wi-Fi, a book library, a rooftop terrace, and 15% off your first stay. You can also call our registrar ${mgr.name} directly at ${mgr.phone}.`
          : lang === "uz"
          ? `Yordam berishdan mamnunman! MidHotel'da -52 dB sokin xonalar, bepul 1 Gbit/s Wi-Fi, kutubxona, terrasa va birinchi tashrifga 15% chegirma mavjud. Registrator ${mgr.name}: ${mgr.phone}.`
          : `С радостью помогу! В MidHotel вас ждут тихие номера с шумоизоляцией до -52 дБ, бесплатный быстрый Wi-Fi, библиотека, терраса и скидка 15% при первом посещении. Прямой номер старшего регистратора (${mgr.name}): ${mgr.phone}.`;
    }

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json(
      { reply: "MidHotel AI Concierge is ready to assist you." },
      { status: 200 }
    );
  }
}
