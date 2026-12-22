import { NextResponse } from "next/server";
import { generateConciergeReply } from "@/lib/ai-engine";
import {
  FIRST_VISIT_DISCOUNT_PERCENT,
  LIBRARY_BOOKS,
  LOCATION_INFO,
  MANAGERS_DATA,
  NEARBY_PLACES,
  ROOMS_DATA,
  type Language,
} from "@/lib/data";

interface ChatTurn {
  role: "user" | "assistant";
  text: string;
}

function buildSystemInstruction(lang: Language): string {
  const roomsSummary = ROOMS_DATA.map(
    (r) =>
      `- ${r.name[lang]} (${r.sizeSqm} m², до ${r.maxGuests} чел., шумоизоляция -${r.soundproofDb} дБ, взрослый $${r.adultDailyRate}/сут или $${r.adultHourlyRate}/час, ребёнок $${r.childDailyRate}/сут или $${r.childHourlyRate}/час)`
  ).join("\n");

  const nearbySummary = NEARBY_PLACES.map(
    (p) => `- ${p.name} (${p.category}, ${p.walkMinutes} мин, ${p.hours})`
  ).join("\n");

  const booksSummary = LIBRARY_BOOKS.map(
    (b) => `${b.title} (${b.author}, ${b.language})`
  ).join("; ");

  return `Ты — живой, умный, тёплый и вежливый AI-консьерж премиального бутик-отеля MidHotel (стиль Golden Diamond × Sorrento × Vineyard).
Отвечай на языке пользователя (текущий язык интерфейса: ${lang}). Будь естественным, разносторонним, не повторяй шаблонные фразы, помогай с любыми вопросами — как про отель, так и про путешествия, расчёт стоимости и отдых.

Данные MidHotel:
- Адрес: ${LOCATION_INFO.address[lang]} (${LOCATION_INFO.coordinates})
- Преимущества: шумоподавление в номерах до -54 дБ, бесплатный быстрый Wi-Fi 1 Гбит/с везде (номера, библиотека, терраса), скидка ${FIRST_VISIT_DISCOUNT_PERCENT}% при первом посещении, почасовой, посуточный и вечный тариф «Навсегда», календарь работает до 3000 года.
- Номера (8 уникальных комнат):
${roomsSummary}
- Библиотека книг 24/7: ${booksSummary}
- Рядом с отелем:
${nearbySummary}
- Телефон для бронирования и поддержки: ${MANAGERS_DATA[0].phone} (${MANAGERS_DATA[0].name}).`;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      message?: string;
      lang?: Language;
      history?: ChatTurn[];
    };
    const message = (body.message ?? "").trim();
    const lang: Language = body.lang ?? "ru";
    const history = Array.isArray(body.history) ? body.history : [];

    const apiKey =
      process.env.GEMINI_API_KEY ||
      process.env.GOOGLE_AI_STUDIO_API_KEY ||
      "";

    if (apiKey && message) {
      try {
        const contents = [
          ...history.slice(-10).map((turn) => ({
            role: turn.role === "user" ? "user" : "model",
            parts: [{ text: turn.text }],
          })),
          {
            role: "user",
            parts: [{ text: message }],
          },
        ];

        const modelsToTry = ["gemini-flash-latest", "gemini-flash-lite-latest"];

        for (const modelName of modelsToTry) {
          const geminiRes = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(
              apiKey
            )}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                systemInstruction: {
                  parts: [{ text: buildSystemInstruction(lang) }],
                },
                contents,
                generationConfig: {
                  temperature: 0.75,
                  maxOutputTokens: 450,
                },
              }),
            }
          );

          if (geminiRes.ok) {
            const data = await geminiRes.json();
            const text =
              data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
            if (text) {
              return NextResponse.json({
                reply: text,
                provider: `gemini:${modelName}`,
              });
            }
          }
        }
      } catch {
        // Fall through to local smart fallback if Gemini network/key fails
      }
    }

    const fallbackReply = generateConciergeReply(message, lang);
    return NextResponse.json({ reply: fallbackReply, provider: "fallback" });
  } catch {
    return NextResponse.json(
      { reply: "MidHotel AI Concierge готов помочь вам.", provider: "fallback" },
      { status: 200 }
    );
  }
}
