export type Language = "ru" | "en" | "uz";

export interface RoomItem {
  id: string;
  slug: string;
  name: Record<Language, string>;
  category: Record<Language, string>;
  description: Record<Language, string>;
  adultHourlyRate: number;
  childHourlyRate: number;
  adultDailyRate: number;
  childDailyRate: number;
  maxGuests: number;
  soundproofDb: number;
  floor: number;
  sizeSqm: number;
  imageUrl: string;
  galleryUrls: { url: string; angle: Record<Language, string> }[];
  highlights: Record<Language, string[]>;
}

export interface ManagerItem {
  id: string;
  name: string;
  role: "admin" | "manager";
  title: Record<Language, string>;
  phone: string;
  languages: string;
  shift: Record<Language, string>;
  bio: Record<Language, string>;
}

export interface BookItem {
  id: string;
  title: string;
  author: string;
  genre: Record<Language, string>;
  language: string;
  shelf: string;
  available: boolean;
}

export interface NearbyPlace {
  id: string;
  category: "restaurant" | "karaoke" | "entertainment" | "spa";
  name: string;
  walkMinutes: number;
  description: Record<Language, string>;
  hours: string;
  imageUrl: string;
}

export interface BookingRecord {
  id: string;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  roomId: string;
  roomName: string;
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  stayMode: "hourly" | "daily";
  durationUnits: number;
  adultsCount: number;
  childrenCount: number;
  isFirstVisit: boolean;
  discountPercent: number;
  baseTotal: number;
  finalTotal: number;
  status: "confirmed" | "checked_in" | "completed" | "cancelled";
  registrarName: string;
  registrarPhone: string;
  createdAt: string;
}

export const FIRST_VISIT_DISCOUNT_PERCENT = 15;

export const ROOMS_DATA: RoomItem[] = [
  {
    id: "room-quiet-studio",
    slug: "quiet-beige-studio",
    name: {
      ru: "Тихая Студия «Травертин»",
      en: "Quiet Travertine Studio",
      uz: "Sokin Travertin Studiya",
    },
    category: {
      ru: "Шумоподавление 45 дБ",
      en: "45 dB Soundproof",
      uz: "45 dB Shovqindan himoya",
    },
    description: {
      ru: "Тёплый бежевый интерьер с двойным акустическим остеклением, скоростным Wi-Fi 1 Гбит/с и панорамным углом на тихий внутренний сад.",
      en: "Warm beige interior with double acoustic glazing, 1 Gbps free Wi-Fi, and a serene angle overlooking the inner courtyard.",
      uz: "Ikki qavatli akustik oynalar, bepul 1 Gbit/s Wi-Fi va sokin hovliga qaragan issiq bej interyer.",
    },
    adultHourlyRate: 18,
    childHourlyRate: 9,
    adultDailyRate: 95,
    childDailyRate: 45,
    maxGuests: 3,
    soundproofDb: 45,
    floor: 2,
    sizeSqm: 34,
    imageUrl: "/images/room-suite.jpg",
    galleryUrls: [
      {
        url: "/images/room-suite.jpg",
        angle: { ru: "Главный ракурс спальни", en: "Main Suite Angle", uz: "Asosiy yotoqxona ko'rinishi" },
      },
      {
        url: "/images/hero-hotel.jpg",
        angle: { ru: "Вид с фасада и окон", en: "Facade & Window View", uz: "Fasad va deraza ko'rinishi" },
      },
      {
        url: "/images/library-lounge.jpg",
        angle: { ru: "Доступ к тихой библиотеке", en: "Private Library Access", uz: "Kutubxona zonasi" },
      },
    ],
    highlights: {
      ru: ["Шумоизоляция -45 дБ", "Бесплатный Wi-Fi 1 Гбит/с", "Аромат натурального льна", "Доступ в библиотеку 24/7"],
      en: ["-45 dB Acoustic Walls", "Free 1 Gbps Wi-Fi", "Organic Linen Bedding", "24/7 Library Access"],
      uz: ["-45 dB Shovqin izolyatsiyasi", "Bepul 1 Gbit/s Wi-Fi", "Tabiiy zig'ir choyshablar", "24/7 Kutubxona"],
    },
  },
  {
    id: "room-acoustic-deluxe",
    slug: "acoustic-deluxe-suite",
    name: {
      ru: "Акустический Люкс «Кашемир»",
      en: "Cashmere Fluted Suite",
      uz: "Kashmir Akustik Lyuks",
    },
    category: {
      ru: "Шумоподавление 50 дБ",
      en: "50 dB Soundproof",
      uz: "50 dB Shovqindan himoya",
    },
    description: {
      ru: "Рифлёный травертин, струящийся натуральный лён и абсолютная тишина -50 дБ даже в центре оживлённого квартала.",
      en: "Fluted travertine walls, billowing sheer linen, and -50 dB acoustic calm right in the lively central quarter.",
      uz: "Travertin devorlar, tabiiy zig'ir pardalar va markazda -50 dB to'liq sokinlik.",
    },
    adultHourlyRate: 24,
    childHourlyRate: 12,
    adultDailyRate: 135,
    childDailyRate: 60,
    maxGuests: 4,
    soundproofDb: 50,
    floor: 3,
    sizeSqm: 48,
    imageUrl: "/images/room-cashmere.jpg",
    galleryUrls: [
      {
        url: "/images/room-cashmere.jpg",
        angle: { ru: "Рифлёный травертин и кровать", en: "Fluted Travertine & Bed", uz: "Travertin va yotoq" },
      },
      {
        url: "/images/room-courtyard.jpg",
        angle: { ru: "Каменная ванная у арки", en: "Limestone Bath Alcove", uz: "Tosh vanna zonasi" },
      },
      {
        url: "/images/terrace-view.jpg",
        angle: { ru: "Вечерний вид на террасу", en: "Evening Terrace Angle", uz: "Kechki terrasa ko'rinishi" },
      },
    ],
    highlights: {
      ru: ["Студийная тишина -50 дБ", "Быстрый Wi-Fi без лимита", "Кофемашина и чайная карта", "Приоритет на террасе"],
      en: ["Studio-Grade -50 dB Silence", "Unlimited Fast Wi-Fi", "Artisan Coffee Bar", "Terrace Priority Seating"],
      uz: ["Studiya darajasidagi -50 dB sokinlik", "Cheksiz tezkor Wi-Fi", "Kofe bari", "Terrasada ustuvor joy"],
    },
  },
  {
    id: "room-garden-villa",
    slug: "olive-garden-villa",
    name: {
      ru: "Садовая Вилла «Олива»",
      en: "Olive Garden Villa Suite",
      uz: "Zaytun Bog'i Villasi",
    },
    category: {
      ru: "Сад • Тишина 48 дБ",
      en: "Garden • 48 dB Quiet",
      uz: "Bog' • 48 dB Sokinlik",
    },
    description: {
      ru: "Вдохновлено The Vineyard: французские двери выходят прямо в тихий оливковый двор, кровать с дубовым балдахином и тёплый терракотовый пол.",
      en: "Inspired by The Vineyard: French doors opening into a sunlit olive courtyard, oak canopy bed, and warm terracotta stone.",
      uz: "The Vineyard ilhomi bilan: quyoshli zaytun hovlisiga ochiladigan eshiklar va eman karavot.",
    },
    adultHourlyRate: 28,
    childHourlyRate: 11,
    adultDailyRate: 165,
    childDailyRate: 55,
    maxGuests: 5,
    soundproofDb: 48,
    floor: 1,
    sizeSqm: 62,
    imageUrl: "/images/room-garden-villa.jpg",
    galleryUrls: [
      {
        url: "/images/room-garden-villa.jpg",
        angle: { ru: "Выход в оливковый сад", en: "Olive Courtyard Doors", uz: "Zaytun hovlisiga chiqish" },
      },
      {
        url: "/images/spa-center.jpg",
        angle: { ru: "Прямой проход в спа-зону", en: "Direct Spa Access", uz: "Spa zonasiga kirish" },
      },
      {
        url: "/images/hero-hotel.jpg",
        angle: { ru: "Садовый фасад отеля", en: "Garden Facade View", uz: "Bog' fasadi" },
      },
    ],
    highlights: {
      ru: ["Собственный выход в сад", "Отдельный детский тариф", "Шумоподавление -48 дБ", "Быстрый Wi-Fi 1 Гбит/с"],
      en: ["Private Garden Access", "Special Child Rate", "-48 dB Soundproofing", "1 Gbps Free Wi-Fi"],
      uz: ["Shaxsiy bog' chiqishi", "Bolalar uchun maxsus tarif", "-48 dB Shovqin himoyasi", "Bepul 1 Gbit/s Wi-Fi"],
    },
  },
  {
    id: "room-penthouse",
    slug: "sorrento-sky-penthouse",
    name: {
      ru: "Пентхаус «Панорама Сорренто»",
      en: "Sorrento Sky Penthouse",
      uz: "Sorrento Sky Pentxaus",
    },
    category: {
      ru: "Премиум • 52 дБ",
      en: "Penthouse • 52 dB",
      uz: "Pentxaus • 52 dB",
    },
    description: {
      ru: "Верхний этаж с деревянными балками, камином из травертина, диваном букли и панорамными окнами на золотой закат.",
      en: "Top-floor sanctuary with vaulted oak beams, carved travertine fireplace, curved bouclé lounge, and twilight skyline views.",
      uz: "Yuqori qavatda eman to'sinlar, travertin kamin va quyosh botishi manzarali keng pentxaus.",
    },
    adultHourlyRate: 35,
    childHourlyRate: 15,
    adultDailyRate: 210,
    childDailyRate: 75,
    maxGuests: 6,
    soundproofDb: 52,
    floor: 5,
    sizeSqm: 78,
    imageUrl: "/images/room-penthouse.jpg",
    galleryUrls: [
      {
        url: "/images/room-penthouse.jpg",
        angle: { ru: "Гостиная с камином", en: "Fireplace & Skyline", uz: "Kaminli mehmonxona" },
      },
      {
        url: "/images/terrace-view.jpg",
        angle: { ru: "Частная терраса на крыше", en: "Private Rooftop Terrace", uz: "Shaxsiy terrasa" },
      },
      {
        url: "/images/room-cashmere.jpg",
        angle: { ru: "Спальная зона люкса", en: "Master Suite Wing", uz: "Asosiy yotoqxona" },
      },
    ],
    highlights: {
      ru: ["Максимум тишины -52 дБ", "Камин и панорама заката", "Выделенный канал Wi-Fi", "Персональный консьерж"],
      en: ["Peak Silence -52 dB", "Travertine Fireplace", "Dedicated Wi-Fi Channel", "Personal Concierge"],
      uz: ["Maksimal sokinlik -52 dB", "Travertin kamin", "Alohida Wi-Fi kanali", "Shaxsiy konsyerj"],
    },
  },
  {
    id: "room-courtyard-bath",
    slug: "limestone-arch-suite",
    name: {
      ru: "Арочный Люкс с Ванной «Тассо»",
      en: "Tasso Limestone Arch Suite",
      uz: "Tasso Arka Lyuks",
    },
    category: {
      ru: "Спа-люкс • 49 дБ",
      en: "Spa Suite • 49 dB",
      uz: "Spa lyuks • 49 dB",
    },
    description: {
      ru: "Вдохновлено Hotel du Tasso: скульптурная ванна из светлого известняка у солнечного арочного окна и спальня в тонах слоновой кости.",
      en: "Inspired by Hotel du Tasso: sculpted limestone soaking tub beside a sunlit arched courtyard window and ivory linen bedroom.",
      uz: "Hotel du Tasso uslubida: quyoshli arka deraza yonidagi ohaktosh vanna va fil suyagi rangidagi yotoqxona.",
    },
    adultHourlyRate: 26,
    childHourlyRate: 12,
    adultDailyRate: 150,
    childDailyRate: 60,
    maxGuests: 4,
    soundproofDb: 49,
    floor: 3,
    sizeSqm: 54,
    imageUrl: "/images/room-courtyard.jpg",
    galleryUrls: [
      {
        url: "/images/room-courtyard.jpg",
        angle: { ru: "Ванна у арочного окна", en: "Arched Window Bath", uz: "Arka deraza yonida vanna" },
      },
      {
        url: "/images/library-lounge.jpg",
        angle: { ru: "Тихая библиотека рядом", en: "Quiet Library Nearby", uz: "Yaqinidagi kutubxona" },
      },
      {
        url: "/images/spa-center.jpg",
        angle: { ru: "Спа-комплимент гостям", en: "Thermal Spa Access", uz: "Termal spa" },
      },
    ],
    highlights: {
      ru: ["Скульптурная каменная ванна", "Шумоизоляция -49 дБ", "Быстрый Wi-Fi 1 Гбит/с", "Спа-халаты и ароматерапия"],
      en: ["Sculpted Limestone Tub", "-49 dB Soundproofing", "1 Gbps Free Wi-Fi", "Aromatherapy Amenities"],
      uz: ["Tosh vanna", "-49 dB Shovqin izolyatsiyasi", "Bepul 1 Gbit/s Wi-Fi", "Aromaterapiya"],
    },
  },
  {
    id: "room-terrace-sky",
    slug: "terrace-family-residence",
    name: {
      ru: "Семейный Сьют у Террасы",
      en: "Terrace Family Residence",
      uz: "Terrasali Oilaviy Rezidensiya",
    },
    category: {
      ru: "Для семьи • 48 дБ",
      en: "Family Suite • 48 dB",
      uz: "Oila uchun • 48 dB",
    },
    description: {
      ru: "Двухкомнатный светлый номер с прямым выходом на зелёную террасу, отдельным детским тарифом и библиотекой в двух шагах.",
      en: "Two-room sunlit residence with direct rooftop terrace access, dedicated child pricing, and the book library steps away.",
      uz: "Terrasaga to'g'ridan-to'g'ri chiqish, bolalar uchun qulay tarif va kutubxona yaqinidagi ikki xonali rezidensiya.",
    },
    adultHourlyRate: 25,
    childHourlyRate: 10,
    adultDailyRate: 145,
    childDailyRate: 50,
    maxGuests: 6,
    soundproofDb: 48,
    floor: 4,
    sizeSqm: 60,
    imageUrl: "/images/terrace-view.jpg",
    galleryUrls: [
      {
        url: "/images/terrace-view.jpg",
        angle: { ru: "Выход на террасу на закате", en: "Sunset Terrace Access", uz: "Quyosh botishidagi terrasa" },
      },
      {
        url: "/images/room-garden-villa.jpg",
        angle: { ru: "Семейная спальня", en: "Family Bedroom", uz: "Oilaviy yotoqxona" },
      },
      {
        url: "/images/room-suite.jpg",
        angle: { ru: "Детская зона отдыха", en: "Lounge Alcove", uz: "Dam olish zonasi" },
      },
    ],
    highlights: {
      ru: ["Отдельный детский тариф", "Выход на панорамную террасу", "Шумоподавление -48 дБ", "Детские книги из библиотеки"],
      en: ["Special Child Rate", "Direct Terrace Access", "-48 dB Soundproofing", "Curated Kids Books"],
      uz: ["Bolalar uchun maxsus tarif", "Terrasaga to'g'ridan-to'g'ri chiqish", "-48 dB Shovqin himoyasi", "Bolalar kitoblari"],
    },
  },
  {
    id: "room-royal-diamond",
    slug: "royal-diamond-presidential",
    name: {
      ru: "Президентский Люкс «Золотой Алмаз»",
      en: "Royal Diamond Presidential Suite",
      uz: "Qirollik Olmos Prezident Lyuksi",
    },
    category: {
      ru: "VIP • Тишина 54 дБ",
      en: "VIP • 54 dB Silence",
      uz: "VIP • 54 dB Sokinlik",
    },
    description: {
      ru: "Флагманский люкс в стиле золотистого алмаза: изголовье с золотым тиснением, мраморный травертин, хрустальный свет и панорамный обзор.",
      en: "Flagship Golden Diamond suite with sculpted champagne-gold headboard, fluted travertine walls, crystal glow, and skyline views.",
      uz: "Oltin olmos uslubidagi flagman lyuks: travertin devorlar, billur yoritish va shahar panoramasi.",
    },
    adultHourlyRate: 45,
    childHourlyRate: 18,
    adultDailyRate: 280,
    childDailyRate: 90,
    maxGuests: 6,
    soundproofDb: 54,
    floor: 6,
    sizeSqm: 96,
    imageUrl: "/images/room-royal-diamond.jpg",
    galleryUrls: [
      {
        url: "/images/room-royal-diamond.jpg",
        angle: { ru: "Королевская спальня", en: "Presidential Bedroom", uz: "Qirollik yotoqxonasi" },
      },
      {
        url: "/images/room-penthouse.jpg",
        angle: { ru: "Панорамная гостиная", en: "Panoramic Lounge", uz: "Panoramali zal" },
      },
      {
        url: "/images/spa-center.jpg",
        angle: { ru: "Приватный доступ в спа", en: "Private Thermal Spa", uz: "Shaxsiy spa" },
      },
    ],
    highlights: {
      ru: ["Рекордная тишина -54 дБ", "Отделка золотом и травертином", "Личный консьерж 24/7", "VIP-трансфер включён"],
      en: ["Record -54 dB Silence", "Gold & Travertine Finish", "24/7 Private Concierge", "VIP Lounge Access"],
      uz: ["Rekord -54 dB sokinlik", "Oltin va travertin bezak", "24/7 Shaxsiy konsyerj", "VIP xizmat"],
    },
  },
  {
    id: "room-atelier-loft",
    slug: "designer-atelier-loft",
    name: {
      ru: "Дизайнерский Лофт «Ателье»",
      en: "Designer Atelier Loft",
      uz: "Dizayner Atelye Loft",
    },
    category: {
      ru: "Арт-люкс • 50 дБ",
      en: "Art Loft • 50 dB",
      uz: "Art loft • 50 dB",
    },
    description: {
      ru: "Тёплые панели из ореха с золотой инкрустацией, уголок для чтения с арт-книгами, быстрый Wi-Fi 1 Гбит/с и мягкий дневной свет.",
      en: "Walnut paneling with brushed gold inlays, minimalist bouclé reading nook, curated art books, and 1 Gbps free Wi-Fi.",
      uz: "Oltin bezakli yong'oq panellari, kitob o'qish burchagi va bepul 1 Gbit/s Wi-Fi.",
    },
    adultHourlyRate: 27,
    childHourlyRate: 12,
    adultDailyRate: 155,
    childDailyRate: 58,
    maxGuests: 4,
    soundproofDb: 50,
    floor: 4,
    sizeSqm: 56,
    imageUrl: "/images/room-atelier-loft.jpg",
    galleryUrls: [
      {
        url: "/images/room-atelier-loft.jpg",
        angle: { ru: "Интерьер ателье и книги", en: "Atelier & Books", uz: "Atelye va kitoblar" },
      },
      {
        url: "/images/library-lounge.jpg",
        angle: { ru: "Салон библиотеки", en: "Library Salon", uz: "Kutubxona zali" },
      },
      {
        url: "/images/room-cashmere.jpg",
        angle: { ru: "Зона отдыха", en: "Rest Alcove", uz: "Dam olish zonasi" },
      },
    ],
    highlights: {
      ru: ["Шумоизоляция -50 дБ", "Коллекция арт-книг в номере", "Гигабитный Wi-Fi", "Идеально для работы и сна"],
      en: ["-50 dB Acoustic Quiet", "In-Suite Art Books", "Gigabit Free Wi-Fi", "Work & Sleep Sanctuary"],
      uz: ["-50 dB Shovqin izolyatsiyasi", "Xonadagi art-kitoblar", "Gigabit Wi-Fi", "Ish va dam olish uchun"],
    },
  },
];

export const MANAGERS_DATA: ManagerItem[] = [
  {
    id: "mgr-alina",
    name: "Алина Каримова",
    role: "admin",
    title: {
      ru: "Старший администратор и руководитель бронирования",
      en: "Head Administrator & Reservations Lead",
      uz: "Bosh administrator va bronlash rahbari",
    },
    phone: "+998 90 123-45-67",
    languages: "RU • EN • UZ",
    shift: {
      ru: "Ежедневно • 08:00 – 20:00",
      en: "Daily • 08:00 – 20:00",
      uz: "Har kuni • 08:00 – 20:00",
    },
    bio: {
      ru: "Встречает каждого гостя с теплом, оформляет скидку 15% на первый визит и подбирает идеальный тихий номер.",
      en: "Welcomes every guest warmly, applies the 15% first-visit privilege, and curates your ideal quiet room.",
      uz: "Har bir mehmonni samimiy kutib oladi, birinchi tashrif uchun 15% chegirma rasmiylashtiradi.",
    },
  },
  {
    id: "mgr-timur",
    name: "Тимур Садыков",
    role: "manager",
    title: {
      ru: "Менеджер-регистратор дневной смены",
      en: "Day Shift Reservations Manager",
      uz: "Kunduzgi smena menejer-registratori",
    },
    phone: "+998 90 234-56-78",
    languages: "RU • EN",
    shift: {
      ru: "Пн–Сб • 09:00 – 21:00",
      en: "Mon–Sat • 09:00 – 21:00",
      uz: "Du–Sha • 09:00 – 21:00",
    },
    bio: {
      ru: "Помогает с почасовым и посуточным расчётом, бронирует столики на террасе и в ближайших ресторанах.",
      en: "Handles instant hourly/daily calculations and reserves tables on our terrace or partner restaurants.",
      uz: "Soatlik va kunlik hisob-kitoblarda yordam beradi, terrasa va restoranlarda joy band qiladi.",
    },
  },
  {
    id: "mgr-madina",
    name: "Мадина Юсупова",
    role: "manager",
    title: {
      ru: "Ночной менеджер-регистратор и забота о гостях",
      en: "Night Concierge & Guest Care Manager",
      uz: "Tungi konsyerj va mehmonlar g'amxo'ri",
    },
    phone: "+998 90 345-67-89",
    languages: "RU • UZ • EN",
    shift: {
      ru: "Ежедневно • 20:00 – 08:00",
      en: "Daily • 20:00 – 08:00",
      uz: "Har kuni • 20:00 – 08:00",
    },
    bio: {
      ru: "Отвечает за ночное заселение 24/7, тишину в коридорах, библиотечный сервис и трансфер до караоке-клубов.",
      en: "Manages 24/7 late check-ins, acoustic serenity, late-night library requests, and local nightlife tips.",
      uz: "24/7 tungi joylashtirish, sokinlik nazorati va tungi kutubxona xizmatiga mas'ul.",
    },
  },
];

export const LIBRARY_BOOKS: BookItem[] = [
  {
    id: "bk-1",
    title: "Монокль и Архитектура Тишины",
    author: "Тайлер Брюле",
    genre: { ru: "Дизайн и урбанистика", en: "Design & Living", uz: "Dizayn va shaharsozlik" },
    language: "RU",
    shelf: "A-1",
    available: true,
  },
  {
    id: "bk-2",
    title: "The Kinfolk Home",
    author: "Nathan Williams",
    genre: { ru: "Эстетика интерьеров", en: "Interior Aesthetics", uz: "Interyer estetikasi" },
    language: "EN",
    shelf: "A-3",
    available: true,
  },
  {
    id: "bk-3",
    title: "Искусство гостеприимства",
    author: "Дэнни Мейер",
    genre: { ru: "Сервис и философия", en: "Hospitality", uz: "Mehmondo'stlik san'ati" },
    language: "RU",
    shelf: "B-2",
    available: true,
  },
  {
    id: "bk-4",
    title: "O'tkan Kunlar (Коллекционное издание)",
    author: "Abdulla Qodiriy",
    genre: { ru: "Классика", en: "Classic Literature", uz: "Mumtoz adabiyot" },
    language: "UZ",
    shelf: "C-1",
    available: true,
  },
  {
    id: "bk-5",
    title: "Quiet: The Power of Introverts",
    author: "Susan Cain",
    genre: { ru: "Психология", en: "Psychology", uz: "Psixologiya" },
    language: "EN",
    shelf: "B-4",
    available: true,
  },
  {
    id: "bk-6",
    title: "Маленький принц (Подарочное издание)",
    author: "Антуан де Сент-Экзюпери",
    genre: { ru: "Для всей семьи", en: "Family & Kids", uz: "Oila va bolalar uchun" },
    language: "RU",
    shelf: "D-1",
    available: true,
  },
];

export const NEARBY_PLACES: NearbyPlace[] = [
  {
    id: "np-1",
    category: "restaurant",
    name: "Terracotta Bistro & Wine",
    walkMinutes: 2,
    hours: "08:00 – 23:30",
    imageUrl: "/images/terrace-view.jpg",
    description: {
      ru: "Авторская кухня, завтраки и винная карта в 150 метрах от входа MidHotel.",
      en: "Signature dining, artisan breakfasts, and curated wine cellar 150m from our lobby.",
      uz: "MidHotel kirishidan 150 metr narida mualliflik oshxonasi va nonushtalar.",
    },
  },
  {
    id: "np-2",
    category: "karaoke",
    name: "Velvet Voice Karaoke Lounge",
    walkMinutes: 4,
    hours: "18:00 – 04:00",
    imageUrl: "/images/hero-hotel.jpg",
    description: {
      ru: "Премиум караоке-комнаты с живым звуком и коктейльным баром — веселитесь рядом, а спите в полной тишине.",
      en: "Private VIP karaoke suites with studio sound — party steps away, sleep in total silence back at MidHotel.",
      uz: "VIP karaoke zallari — ko'ngilxushlik bir qadam narida, uyqu esa MidHotel'da to'liq sokinlikda.",
    },
  },
  {
    id: "np-3",
    category: "spa",
    name: "Aurelia Travertine Spa",
    walkMinutes: 3,
    hours: "09:00 – 22:00",
    imageUrl: "/images/spa-center.jpg",
    description: {
      ru: "Термальный бассейн, хаммам и расслабляющий массаж в эстетике тёплого камня.",
      en: "Thermal pool, hammam, and restorative massage in a warm stone sanctuary.",
      uz: "Issiq tosh estetikasidagi termal hovuz, hammom va dam olish massaji.",
    },
  },
  {
    id: "np-4",
    category: "entertainment",
    name: "Central Promenade & Jazz Club",
    walkMinutes: 5,
    hours: "10:00 – 02:00",
    imageUrl: "/images/library-lounge.jpg",
    description: {
      ru: "Вечерний променад, бутики, арт-галерея и живой джаз по пятницам и субботам.",
      en: "Evening promenade, boutiques, art gallery, and live jazz sessions every weekend.",
      uz: "Kechki sayilgoh, butiklar, san'at galereyasi va jonli jazz musiqasi.",
    },
  },
];

export const INITIAL_BOOKINGS: BookingRecord[] = [
  {
    id: "bk-seed-1",
    guestName: "Дамир Волков",
    guestPhone: "+998 90 555-11-22",
    guestEmail: "damir@example.com",
    roomId: "room-acoustic-deluxe",
    roomName: "Акустический Люкс «Кашемир»",
    checkIn: "2026-12-18",
    checkOut: "2026-12-20",
    stayMode: "daily",
    durationUnits: 2,
    adultsCount: 2,
    childrenCount: 1,
    isFirstVisit: true,
    discountPercent: 15,
    baseTotal: 660,
    finalTotal: 561,
    status: "checked_in",
    registrarName: "Алина Каримова",
    registrarPhone: "+998 90 123-45-67",
    createdAt: "2026-12-17T09:30:00Z",
  },
  {
    id: "bk-seed-2",
    guestName: "Елена Соколова",
    guestPhone: "+998 90 777-33-44",
    guestEmail: "elena@example.com",
    roomId: "room-terrace-family",
    roomName: "Семейная Резиденция у Террасы",
    checkIn: "2026-12-21",
    checkOut: "2026-12-24",
    stayMode: "daily",
    durationUnits: 3,
    adultsCount: 2,
    childrenCount: 2,
    isFirstVisit: false,
    discountPercent: 0,
    baseTotal: 1320,
    finalTotal: 1320,
    status: "confirmed",
    registrarName: "Тимур Садыков",
    registrarPhone: "+998 90 234-56-78",
    createdAt: "2026-12-17T10:15:00Z",
  },
  {
    id: "bk-seed-3",
    guestName: "Азиз Рахимов",
    guestPhone: "+998 90 888-99-00",
    guestEmail: "aziz@example.com",
    roomId: "room-quiet-studio",
    roomName: "Тихая Студия «Травертин»",
    checkIn: "2026-12-17",
    checkOut: "2026-12-18",
    stayMode: "hourly",
    durationUnits: 6,
    adultsCount: 1,
    childrenCount: 0,
    isFirstVisit: true,
    discountPercent: 15,
    baseTotal: 108,
    finalTotal: 91.8,
    status: "checked_in",
    registrarName: "Мадина Юсупова",
    registrarPhone: "+998 90 345-67-89",
    createdAt: "2026-12-17T11:00:00Z",
  },
];

export const LOCATION_INFO = {
  address: {
    ru: "ул. Амира Темура, 48А, Центральный квартал",
    en: "48A Amir Temur Avenue, Central Quarter",
    uz: "Amir Temur ko'chasi, 48A, Markaziy mavze",
  },
  googleMapsUrl: "https://maps.google.com/?q=41.311081,69.240562",
  yandexMapsUrl: "https://yandex.com/maps/?pt=69.240562,41.311081&z=16",
  coordinates: "41.3111° N, 69.2406° E",
};
