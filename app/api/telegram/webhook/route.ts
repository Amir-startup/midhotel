import { NextResponse } from "next/server";
import {
  askMidHotelConsultant,
  type ChatTurn,
} from "@/lib/gemini-consultant";
import type { Language } from "@/lib/data";

// Lightweight in-memory chat history per Telegram chat_id
const chatSessions = new Map<number, ChatTurn[]>();

interface TelegramUpdate {
  message?: {
    message_id: number;
    chat: { id: number };
    from?: { first_name?: string; language_code?: string };
    text?: string;
  };
  callback_query?: {
    id: string;
    data?: string;
    from?: { first_name?: string; language_code?: string };
    message?: { chat: { id: number } };
  };
}

function detectLanguage(code?: string): Language {
  if (!code) return "ru";
  if (code.startsWith("uz")) return "uz";
  if (code.startsWith("en")) return "en";
  return "ru";
}

async function callTelegram(
  token: string,
  method: string,
  payload: Record<string, unknown>
) {
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
}

const WELCOME_KEYBOARD = {
  inline_keyboard: [
    [
      { text: "Подобрать номер", callback_data: "prompt:Посоветуй лучший тихий номер для 2 взрослых" },
      { text: "Цены и -15% скидка", callback_data: "prompt:Расскажи про цены для взрослых и детей и скидку 15%" },
    ],
    [
      { text: "Спа, караоке, еда рядом", callback_data: "prompt:Что есть рядом с отелем: рестораны, спа, караоке?" },
      { text: "Библиотека и терраса", callback_data: "prompt:Расскажи про библиотеку и террасу отеля" },
    ],
  ],
};

export async function GET(request: Request) {
  const token = process.env.TELEGRAM_BOT_TOKEN ?? "";
  const url = new URL(request.url);
  const setup = url.searchParams.get("setup");
  const baseUrl = url.searchParams.get("url");

  if (!token) {
    return NextResponse.json({
      configured: false,
      message:
        "Укажите TELEGRAM_BOT_TOKEN в .env.local (получите токен у @BotFather в Telegram).",
    });
  }

  if (setup === "1" && baseUrl) {
    const webhookUrl = `${baseUrl.replace(/\/$/, "")}/api/telegram/webhook`;
    const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
    const payload: Record<string, unknown> = { url: webhookUrl };
    if (secret) payload.secret_token = secret;
    const result = await callTelegram(token, "setWebhook", payload);
    console.log("[MidHotel Telegram] setWebhook:", webhookUrl, result);
    return NextResponse.json({ configured: true, webhookUrl, result });
  }

  const info = await callTelegram(token, "getMe", {});
  return NextResponse.json({
    configured: true,
    bot: info?.result ?? null,
    hint: "Для привязки webhook передайте ?setup=1&url=https://ваш-домен",
  });
}

export async function POST(request: Request) {
  const token = process.env.TELEGRAM_BOT_TOKEN ?? "";
  if (!token) {
    console.error("[MidHotel Telegram] TELEGRAM_BOT_TOKEN is not configured");
    return NextResponse.json(
      { ok: false, error: "TELEGRAM_BOT_TOKEN is not configured" },
      { status: 500 }
    );
  }

  // Optional webhook secret verification
  const expectedSecret = process.env.TELEGRAM_WEBHOOK_SECRET?.trim();
  if (expectedSecret) {
    const incomingSecret = request.headers.get(
      "x-telegram-bot-api-secret-token"
    );
    if (incomingSecret && incomingSecret !== expectedSecret) {
      console.warn("[MidHotel Telegram] Invalid secret token mismatch");
      return NextResponse.json({ ok: false }, { status: 401 });
    }
    if (!incomingSecret) {
      console.warn(
        "[MidHotel Telegram] TELEGRAM_WEBHOOK_SECRET is set, but Telegram did not send header. Run ?setup=1&url=https://midhotel.vercel.app to sync."
      );
    }
  }

  try {
    const update = (await request.json()) as TelegramUpdate;
    console.log("[MidHotel Telegram] Incoming update:", JSON.stringify(update).slice(0, 300));

    // 1. Handle inline button clicks
    if (update.callback_query) {
      const cq = update.callback_query;
      await callTelegram(token, "answerCallbackQuery", {
        callback_query_id: cq.id,
      });

      const chatId = cq.message?.chat.id;
      const data = cq.data ?? "";
      if (chatId && data.startsWith("prompt:")) {
        const promptText = data.replace("prompt:", "");
        const lang = detectLanguage(cq.from?.language_code);
        const history = chatSessions.get(chatId) ?? [];
        await callTelegram(token, "sendChatAction", {
          chat_id: chatId,
          action: "typing",
        });

        const { reply } = await askMidHotelConsultant(
          promptText,
          lang,
          history
        );
        chatSessions.set(chatId, [
          ...history.slice(-8),
          { role: "user", text: promptText },
          { role: "assistant", text: reply },
        ]);

        await callTelegram(token, "sendMessage", {
          chat_id: chatId,
          text: reply,
        });
      }
      return NextResponse.json({ ok: true });
    }

    // 2. Handle incoming text messages
    const msg = update.message;
    if (!msg?.text || !msg.chat?.id) {
      return NextResponse.json({ ok: true });
    }

    const chatId = msg.chat.id;
    const text = msg.text.trim();
    const lang = detectLanguage(msg.from?.language_code);
    const firstName = msg.from?.first_name ?? "Гость";

    if (text === "/start" || text === "/help") {
      chatSessions.delete(chatId);
      const welcome =
        lang === "en"
          ? `Hello, ${firstName}! I am the MidHotel AI Consultant.\n\nTell me how many adults/children are travelling and for how many days — I will match the best soundproof room, calculate the price with the 15% first-visit discount, and suggest spa, dining, or karaoke nearby.`
          : lang === "uz"
          ? `Assalomu alaykum, ${firstName}! Men MidHotel AI-konsultantiman.\n\nNechta katta va bola borligini hamda necha kunga kelishingizni yozing — eng mos sokin xonani tanlab, 15% chegirma bilan narxini hisoblab beraman.`
          : `Здравствуйте, ${firstName}! Я персональный AI-консультант отеля MidHotel.\n\nНапишите, сколько взрослых и детей планирует заезд и на сколько дней (или часов) — я подберу тихий номер до -54 дБ, сразу сделаю расчёт со скидкой 15% на первый визит и расскажу про спа, библиотеку, террасу и караоке рядом.`;

      await callTelegram(token, "sendMessage", {
        chat_id: chatId,
        text: welcome,
        reply_markup: WELCOME_KEYBOARD,
      });
      return NextResponse.json({ ok: true });
    }

    await callTelegram(token, "sendChatAction", {
      chat_id: chatId,
      action: "typing",
    });

    const history = chatSessions.get(chatId) ?? [];
    const { reply, provider } = await askMidHotelConsultant(text, lang, history);
    console.log(`[MidHotel Telegram] chatId=${chatId} provider=${provider}`);

    chatSessions.set(chatId, [
      ...history.slice(-8),
      { role: "user", text },
      { role: "assistant", text: reply },
    ]);

    const tgSend = await callTelegram(token, "sendMessage", {
      chat_id: chatId,
      text: reply,
    });
    console.log(`[MidHotel Telegram] sendMessage ok=${Boolean(tgSend?.ok)}`);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[MidHotel Telegram] Webhook error:", err);
    return NextResponse.json({ ok: true });
  }
}
