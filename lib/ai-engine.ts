import {
  FIRST_VISIT_DISCOUNT_PERCENT,
  LIBRARY_BOOKS,
  LOCATION_INFO,
  MANAGERS_DATA,
  NEARBY_PLACES,
  ROOMS_DATA,
  type Language,
} from "./data";

export function generateConciergeReply(rawMessage: string, lang: Language): string {
  const msg = rawMessage.trim().toLowerCase();
  const sampleRoom = ROOMS_DATA[0];

  // Extract numbers if user asks for a custom guest/day calculation
  const adultsMatch = msg.match(/(\d+)\s*(взрос|adult|katta)/i);
  const childrenMatch = msg.match(/(\d+)\s*(дет|ребен|ребён|child|bola)/i);
  const daysMatch = msg.match(/(\d+)\s*(дн|ден|сут|day|night|kun)/i);

  if (adultsMatch || childrenMatch) {
    const adults = adultsMatch ? Math.max(1, Number(adultsMatch[1])) : 2;
    const children = childrenMatch ? Math.max(0, Number(childrenMatch[1])) : 0;
    const days = daysMatch ? Math.max(1, Number(daysMatch[1])) : 1;
    const base =
      (adults * sampleRoom.adultDailyRate + children * sampleRoom.childDailyRate) *
      days;
    const discounted = base * (1 - FIRST_VISIT_DISCOUNT_PERCENT / 100);

    if (lang === "en") {
      return `For ${adults} adult(s) and ${children} child(ren) for ${days} night(s) in ${sampleRoom.name.en}: base price is $${base.toFixed(2)}, and with your 15% first-visit discount it is $${discounted.toFixed(2)}!`;
    }
    if (lang === "uz") {
      return `${adults} katta va ${children} bola uchun ${days} kunga (${sampleRoom.name.uz}): asosiy narx $${base.toFixed(2)}, birinchi tashrif 15% chegirmasi bilan $${discounted.toFixed(2)} bo'ladi!`;
    }
    return `Расчёт для ${adults} взр. и ${children} дет. на ${days} сут. в номере «${sampleRoom.name.ru}»: базовая сумма $${base.toFixed(2)}, а со скидкой 15% за первый визит — $${discounted.toFixed(2)}.`;
  }

  if (
    msg.includes("привет") ||
    msg.includes("здрав") ||
    msg.includes("hello") ||
    msg.includes("hi") ||
    msg.includes("salom")
  ) {
    return lang === "en"
      ? "Hello! I'm the MidHotel AI Concierge. Ask me to calculate any stay (e.g. '2 adults 1 child 3 days'), or ask about our 8 soundproof rooms, 15% discount, library, terrace, spa, or karaoke."
      : lang === "uz"
      ? "Assalomu alaykum! Men MidHotel AI-konsyerjiman. Narx hisoblash, 8 ta sokin xona, 15% chegirma, kutubxona, terrasa, spa va karaoke haqida so'rashingiz mumkin."
      : "Здравствуйте! Я дефолтный AI-консьерж MidHotel. Напишите, например, «2 взрослых 1 ребёнок на 3 дня» для расчёта, или спросите про 8 тихих номеров, скидку 15%, библиотеку, террасу, спа или караоке.";
  }

  if (
    msg.includes("скид") ||
    msg.includes("discount") ||
    msg.includes("chegirma") ||
    msg.includes("перв") ||
    msg.includes("first")
  ) {
    return lang === "en"
      ? `First-time guests receive an instant ${FIRST_VISIT_DISCOUNT_PERCENT}% discount on the total stay (hourly, daily, or Forever plan).`
      : lang === "uz"
      ? `Birinchi tashrif uchun umumiy summadan darhol ${FIRST_VISIT_DISCOUNT_PERCENT}% chegirma beriladi.`
      : `При первом посещении MidHotel действует мгновенная скидка ${FIRST_VISIT_DISCOUNT_PERCENT}% на любую длительность проживания (почасово, посуточно или тариф «Навсегда»).`;
  }

  if (
    msg.includes("цен") ||
    msg.includes("стои") ||
    msg.includes("тариф") ||
    msg.includes("price") ||
    msg.includes("narx") ||
    msg.includes("сколько")
  ) {
    const sampleTotal =
      (2 * sampleRoom.adultDailyRate + 1 * sampleRoom.childDailyRate) *
      (1 - FIRST_VISIT_DISCOUNT_PERCENT / 100);
    return lang === "en"
      ? `Adult rates start at $${sampleRoom.adultDailyRate}/day ($${sampleRoom.adultHourlyRate}/hr) and child rates at $${sampleRoom.childDailyRate}/day ($${sampleRoom.childHourlyRate}/hr). 2 adults + 1 child with -15% is $${sampleTotal.toFixed(2)}/day.`
      : lang === "uz"
      ? `Kattalar uchun $${sampleRoom.adultDailyRate}/kun ($${sampleRoom.adultHourlyRate}/soat), bolalar uchun $${sampleRoom.childDailyRate}/kun ($${sampleRoom.childHourlyRate}/soat). 2 katta + 1 bola -15% bilan $${sampleTotal.toFixed(2)}/kun.`
      : `Тарифы для взрослых от $${sampleRoom.adultDailyRate}/сут ($${sampleRoom.adultHourlyRate}/час), для детей от $${sampleRoom.childDailyRate}/сут ($${sampleRoom.childHourlyRate}/час). За 2 взрослых и 1 ребёнка со скидкой 15% — от $${sampleTotal.toFixed(2)}/сут.`;
  }

  if (
    msg.includes("комнат") ||
    msg.includes("номер") ||
    msg.includes("room") ||
    msg.includes("xona") ||
    msg.includes("тишин") ||
    msg.includes("шум") ||
    msg.includes("wifi") ||
    msg.includes("вайф")
  ) {
    const list = ROOMS_DATA.slice(0, 4)
      .map((r) => `${r.name[lang]} (-${r.soundproofDb} dB, $${r.adultDailyRate}/сут)`)
      .join("; ");
    return lang === "en"
      ? `MidHotel has 8 unique soundproof rooms (up to -54 dB) with free 1 Gbps Wi-Fi: ${list}.`
      : lang === "uz"
      ? `MidHotel'da bepul 1 Gbit/s Wi-Fi va -54 dB gacha shovqin izolyatsiyali 8 ta xona mavjud: ${list}.`
      : `В MidHotel 8 уникальных номеров с шумоизоляцией до -54 дБ и бесплатным Wi-Fi 1 Гбит/с: ${list}.`;
  }

  if (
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
    return lang === "en"
      ? `Nearby (2–5 min walk): ${places}. Hover over "Nearby" in the top menu to see live photos.`
      : lang === "uz"
      ? `Yaqin atrofda (2–5 daqiqa): ${places}.`
      : `В 2–5 минутах от отеля: ${places}. Наведите на «Рядом» в верхнем меню, чтобы плавно открылись фотографии.`;
  }

  if (
    msg.includes("библиот") ||
    msg.includes("книг") ||
    msg.includes("library") ||
    msg.includes("террас") ||
    msg.includes("terrace")
  ) {
    return lang === "en"
      ? `Our private book library (${LIBRARY_BOOKS.length}+ books in RU/EN/UZ) and rooftop terrace are open 24/7 with complimentary 1 Gbps Wi-Fi.`
      : lang === "uz"
      ? `Shaxsiy kutubxonamiz (${LIBRARY_BOOKS.length}+ kitob) va terrasa 24/7 bepul Wi-Fi bilan ochiq.`
      : `Отдельная библиотека (${LIBRARY_BOOKS.length}+ книг на RU/EN/UZ) и тёплая терраса работают 24/7 с бесплатным Wi-Fi 1 Гбит/с.`;
  }

  const mgr = MANAGERS_DATA[0];
  return lang === "en"
    ? `I'm ready to help! MidHotel is at ${LOCATION_INFO.address.en}. You can book in the hover calendar (up to year 3000) or call ${mgr.phone}.`
    : lang === "uz"
    ? `Yordam berishga tayyorman! Manzil: ${LOCATION_INFO.address.uz}. Telefon: ${mgr.phone}.`
    : `С радостью помогу! Мы находимся по адресу ${LOCATION_INFO.address.ru}. Вы можете навести на «Забронировать» вверху для быстрого календаря или позвонить по номеру ${mgr.phone}.`;
}
