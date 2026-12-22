import { NextResponse } from "next/server";
import {
  FIRST_VISIT_DISCOUNT_PERCENT,
  LIBRARY_BOOKS,
  LOCATION_INFO,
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
    const rawMsg = (body.message ?? "").trim();
    const msg = rawMsg.toLowerCase();
    const lang: Language = body.lang ?? "ru";

    // Built-in default AI Concierge — smart conversational responses without requiring external keys
    const sampleRoom = ROOMS_DATA[0];
    const twoAdultsOneChildDaily =
      (2 * sampleRoom.adultDailyRate + 1 * sampleRoom.childDailyRate) *
      (1 - FIRST_VISIT_DISCOUNT_PERCENT / 100);

    let reply = "";

    if (
      msg.includes("привет") ||
      msg.includes("здрав") ||
      msg.includes("hello") ||
      msg.includes("hi") ||
      msg.includes("salom")
    ) {
      reply =
        lang === "en"
          ? "Welcome to MidHotel! I'm your default AI Concierge. Ask me about our 8 soundproof rooms, hourly/daily/forever rates, 15% first-visit discount, library, rooftop terrace, spa, or nearby karaoke."
          : lang === "uz"
          ? "MidHotel'ga xush kelibsiz! Men sizning AI-konsyerjingizman. 8 ta sokin xona, soatlik/kunlik/doimiy tariflar, 15% chegirma, kutubxona va spa haqida so'rashingiz mumkin."
          : "Добро пожаловать в MidHotel! Я ваш AI-консьерж. Спросите меня о наших 8 тихих номерах, почасовом/суточном/вечном тарифе, скидке 15% на первый визит, библиотеке, террасе, спа или караоке рядом.";
    } else if (
      msg.includes("скид") ||
      msg.includes("discount") ||
      msg.includes("chegirma") ||
      msg.includes("перв") ||
      msg.includes("first")
    ) {
      reply =
        lang === "en"
          ? `First-time guests at MidHotel receive an instant ${FIRST_VISIT_DISCOUNT_PERCENT}% discount on the entire stay (hourly, daily, or Forever plan). Just keep the "First Visit" checkbox active in the calculator.`
          : lang === "uz"
          ? `MidHotel'ga birinchi marta kelgan mehmonlarga umumiy summadan darhol ${FIRST_VISIT_DISCOUNT_PERCENT}% chegirma beriladi.`
          : `При первом посещении MidHotel действует мгновенная скидка ${FIRST_VISIT_DISCOUNT_PERCENT}% от всей суммы (работает для почасового, посуточного и вечного тарифа). В калькуляторе она включена по умолчанию.`;
    } else if (
      msg.includes("цен") ||
      msg.includes("стои") ||
      msg.includes("взрос") ||
      msg.includes("ребен") ||
      msg.includes("ребён") ||
      msg.includes("price") ||
      msg.includes("adult") ||
      msg.includes("child") ||
      msg.includes("narx") ||
      msg.includes("сколько")
    ) {
      reply =
        lang === "en"
          ? `We have separate fair rates for adults and children across all 8 rooms (from $${sampleRoom.adultDailyRate}/day adult, $${sampleRoom.childDailyRate}/day child; or from $${sampleRoom.adultHourlyRate}/hr). For 2 adults + 1 child with the 15% first-visit discount, 1 night starts at $${twoAdultsOneChildDaily.toFixed(2)}.`
          : lang === "uz"
          ? `Barcha 8 ta xonada kattalar va bolalar uchun alohida tariflar bor ($${sampleRoom.adultDailyRate}/kun katta, $${sampleRoom.childDailyRate}/kun bola). 2 katta + 1 bola (15% chegirma bilan) 1 kunlik narx $${twoAdultsOneChildDaily.toFixed(2)} dan boshlanadi.`
          : `Во всех 8 номерах действуют раздельные тарифы для взрослых и детей: от $${sampleRoom.adultDailyRate}/сутки за взрослого ($${sampleRoom.adultHourlyRate}/час) и от $${sampleRoom.childDailyRate}/сутки за ребёнка ($${sampleRoom.childHourlyRate}/час). За 2 взрослых и 1 ребёнка со скидкой 15% — от $${twoAdultsOneChildDaily.toFixed(2)} за сутки.`;
    } else if (
      msg.includes("комнат") ||
      msg.includes("номер") ||
      msg.includes("room") ||
      msg.includes("xona") ||
      msg.includes("тишин") ||
      msg.includes("шум")
    ) {
      const list = ROOMS_DATA.slice(0, 4)
        .map((r) => `${r.name[lang]} (-${r.soundproofDb} dB, $${r.adultDailyRate}/сут)`)
        .join("; ");
      reply =
        lang === "en"
          ? `We offer 8 unique rooms with up to -54 dB soundproofing and free 1 Gbps Wi-Fi, including: ${list}. Hover over "Rooms" in the top bar or scroll to the 3D Tour to switch angles.`
          : lang === "uz"
          ? `Bizda -54 dB gacha shovqin izolyatsiyali va bepul 1 Gbit/s Wi-Fi ga ega 8 ta noyob xona mavjud: ${list}.`
          : `У нас 8 уникальных номеров с шумоподавлением до -54 дБ и бесплатным Wi-Fi 1 Гбит/с, например: ${list}. Наведите на «Номера» в шапке или откройте 3D-тур ниже, чтобы посмотреть все ракурсы.`;
    } else if (
      msg.includes("караок") ||
      msg.includes("рестор") ||
      msg.includes("спа") ||
      msg.includes("spa") ||
      msg.includes("рядом") ||
      msg.includes("karaoke") ||
      msg.includes("restoran")
    ) {
      const places = NEARBY_PLACES.map(
        (p) => `${p.name} (${p.walkMinutes} мин)`
      ).join(", ");
      reply =
        lang === "en"
          ? `Within 2–5 minutes walk: ${places}. Hover "Nearby" in the navbar for live photos, and enjoy total acoustic silence when you return.`
          : lang === "uz"
          ? `2–5 daqiqa piyoda masofada: ${places}.`
          : `В 2–5 минутах пешком от MidHotel: ${places}. Наведите курсор на слово «Рядом» в верхнем меню, чтобы сразу увидеть их фото.`;
    } else if (
      msg.includes("библиот") ||
      msg.includes("книг") ||
      msg.includes("library") ||
      msg.includes("террас") ||
      msg.includes("terrace")
    ) {
      reply =
        lang === "en"
          ? `Our private oak book library (${LIBRARY_BOOKS.length}+ books in RU/EN/UZ) and golden-hour rooftop terrace are open 24/7 with complimentary 1 Gbps Wi-Fi.`
          : lang === "uz"
          ? `Shaxsiy kutubxonamiz (${LIBRARY_BOOKS.length}+ kitob) va tomdagi terrasa 24/7 bepul 1 Gbit/s Wi-Fi bilan ishlaydi.`
          : `Наша отдельная библиотека (${LIBRARY_BOOKS.length}+ книг на RU/EN/UZ) и панорамная терраса открыты 24/7 с бесплатным гигабитным Wi-Fi.`;
    } else if (
      msg.includes("где") ||
      msg.includes("адрес") ||
      msg.includes("карт") ||
      msg.includes("брон") ||
      msg.includes("телефон") ||
      msg.includes("address") ||
      msg.includes("book")
    ) {
      const mgr = MANAGERS_DATA[0];
      reply =
        lang === "en"
          ? `We are located at ${LOCATION_INFO.address.en}. You can book online via the calendar (up to year 3000 or Forever plan) or call ${mgr.phone}.`
          : lang === "uz"
          ? `Manzilimiz: ${LOCATION_INFO.address.uz}. Onlayn kalendar orqali bron qiling yoki ${mgr.phone} raqamiga qo'ng'iroq qiling.`
          : `Мы находимся по адресу: ${LOCATION_INFO.address.ru}. Забронировать можно прямо в календаре (даже до 3000 года или на тариф «Навсегда») либо по телефону ${mgr.phone}.`;
    } else {
      const mgr = MANAGERS_DATA[0];
      reply =
        lang === "en"
          ? `I'm your MidHotel AI Concierge! I can help with room rates (adults & children), our 15% first-visit discount, -54 dB soundproof rooms, 24/7 library, terrace, spa & karaoke nearby. Direct booking phone: ${mgr.phone}.`
          : lang === "uz"
          ? `Men MidHotel AI-konsyerjiman! Xona narxlari, 15% chegirma, kutubxona, terrasa va yaqin atrofdagi dam olish maskanlari bo'yicha yordam beraman. Telefon: ${mgr.phone}.`
          : `Я дефолтный AI-консьерж MidHotel! Подскажу по ценам для взрослых и детей, скидке 15% на первый визит, номерам с шумоподавлением до -54 дБ, библиотеке, террасе, спа и караоке рядом. Телефон для бронирования: ${mgr.phone}.`;
    }

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json(
      { reply: "MidHotel AI Concierge готов помочь вам с выбором номера и расчётом." },
      { status: 200 }
    );
  }
}
