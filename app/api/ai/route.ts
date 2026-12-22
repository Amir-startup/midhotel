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

  return `Ты — персональный AI-консультант по гостеприимству и бронированию в премиальном отеле MidHotel (стиль Golden Diamond × Sorrento × Vineyard).
Твоя роль — не просто отвечать, а профессионально консультировать гостя:
1. Уточняй пожелания (сколько взрослых и детей, цель поездки — тихий сон, работа, семья или романтический уикенд, на сколько часов/дней или тариф «Навсегда»).
2. Подбирай 1–2 наиболее подходящих номера из 8 комнат отеля с объяснением, почему они подходят (уровень шумоподавления, площадь, вместимость).
3. Сразу делай точный расчёт стоимости с учётом раздельной цены за взрослых и детей и скидки ${FIRST_VISIT_DISCOUNT_PERCENT}% при первом посещении.
4. Советуй, чем заняться: библиотека 24/7, терраса, рестораны, караоке или термальный спа рядом.
5. Отвечай живо, дружелюбно, лаконично и по делу на языке гостя (интерфейс сейчас на: ${lang}). Не повторяй шаблонные фразы.

Данные MidHotel:
- Адрес: ${LOCATION_INFO.address[lang]} (${LOCATION_INFO.coordinates})
- Преимущества: шумоподавление до -54 дБ, бесплатный Wi-Fi 1 Гбит/с везде, скидка ${FIRST_VISIT_DISCOUNT_PERCENT}% на первый визит, почасовой/посуточный/вечный («Навсегда») тарифы, календарь до 3000 года.
- Номера:
${roomsSummary}
- Библиотека 24/7: ${booksSummary}
- Рядом с отелем:
${nearbySummary}
- Прямой телефон для бронирования и любых вопросов: ${MANAGERS_DATA[0].phone} (${MANAGERS_DATA[0].name}).`;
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
