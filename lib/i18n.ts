import type { Language } from "./data";

export const TRANSLATIONS: Record<
  Language,
  {
    nav: {
      about: string;
      rooms: string;
      booking: string;
      library: string;
      terrace: string;
      nearby: string;
      team: string;
      admin: string;
      bookNow: string;
    };
    hero: {
      badge: string;
      title1: string;
      title2: string;
      subtitle: string;
      ctaPrimary: string;
      ctaSecondary: string;
      totalGuestsLabel: string;
      soundproofStat: string;
      wifiStat: string;
      discountStat: string;
    };
    marquee: string[];
    about: {
      eyebrow: string;
      title: string;
      p1: string;
      p2: string;
      promisesTitle: string;
      promises: { title: string; desc: string }[];
    };
    rooms: {
      eyebrow: string;
      title: string;
      subtitle: string;
      adultRate: string;
      childRate: string;
      perHour: string;
      perDay: string;
      maxGuests: string;
      sqm: string;
      selectRoom: string;
      galleryAngles: string;
    };
    booking: {
      eyebrow: string;
      title: string;
      subtitle: string;
      calendarTitle: string;
      available: string;
      busy: string;
      selected: string;
      stayMode: string;
      hourly: string;
      daily: string;
      hoursLabel: string;
      daysLabel: string;
      adults: string;
      children: string;
      totalPeople: string;
      firstVisit: string;
      firstVisitNote: string;
      payingBreakdown: string;
      adultsPaying: string;
      childrenPaying: string;
      basePrice: string;
      discountLabel: string;
      finalPrice: string;
      guestName: string;
      guestPhone: string;
      guestEmail: string;
      registrarSelect: string;
      submitBtn: string;
      successTitle: string;
      successDesc: string;
      checkIn: string;
      checkOut: string;
    };
    library: {
      eyebrow: string;
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      allLanguages: string;
      shelf: string;
      available: string;
    };
    terrace: {
      eyebrow: string;
      title: string;
      subtitle: string;
      features: string[];
    };
    nearby: {
      eyebrow: string;
      title: string;
      subtitle: string;
      walkMin: string;
      locationCardTitle: string;
      openGoogleMaps: string;
      openYandexMaps: string;
    };
    team: {
      eyebrow: string;
      title: string;
      subtitle: string;
      directLine: string;
    };
    ai: {
      title: string;
      subtitle: string;
      placeholder: string;
      welcome: string;
      quickPrompts: string[];
    };
  }
> = {
  ru: {
    nav: {
      about: "О нас",
      rooms: "Номера",
      booking: "Бронь и расчёт",
      library: "Библиотека",
      terrace: "Терраса",
      nearby: "Рядом",
      team: "Администрация",
      admin: "Панель управления",
      bookNow: "Забронировать",
    },
    hero: {
      badge: "Бежевая эстетика • Тишина и сервис 24/7",
      title1: "Искусство тишины",
      title2: "в самом центре жизни",
      subtitle:
        "MidHotel — бутик-отель в тёплых бежевых тонах с шумоизоляцией до -52 дБ, бесплатным гигабитным Wi-Fi, приватной библиотекой и панорамной террасой.",
      ctaPrimary: "Рассчитать и забронировать",
      ctaSecondary: "Смотреть номера",
      totalGuestsLabel: "Гостей в отеле и на бронях сейчас",
      soundproofStat: "-52 дБ Тишина",
      wifiStat: "1 Гбит/с Wi-Fi Бесплатно",
      discountStat: "-15% Первый визит",
    },
    marquee: [
      "ШУМОПОДАВЛЕНИЕ В КАЖДОМ НОМЕРЕ",
      "БЕСПЛАТНЫЙ БЫСТРЫЙ WI-FI 1 ГБИТ/С",
      "СКИДКА 15% ПРИ ПЕРВОМ ПОСЕЛЕНИИ",
      "ОТДЕЛЬНАЯ БИБЛИОТЕКА С КНИГАМИ",
      "ПАНОРАМНАЯ ТЕРРАСА НА КРЫШЕ",
      "ДОБРАЯ АДМИНИСТРАЦИЯ 24/7",
      "РЕСТОРАНЫ И КАРАОКЕ В 2–4 МИНУТАХ",
    ],
    about: {
      eyebrow: "Философия MidHotel",
      title: "Где бежевый уют встречается с безупречным сервисом",
      p1: "Мы создали MidHotel для тех, кто ценит эстетику, спокойный сон и искреннее человеческое тепло. Пока в двух минутах ходьбы кипят рестораны, джаз-клубы и караоке, за стенами вашего номера царит абсолютная акустическая тишина.",
      p2: "Прозрачный моментальный расчёт стоимости по времени, отдельные честные тарифы для взрослых и детей, живая поддержка доброй администрации и собственный ИИ-консьерж — всё устроено так, чтобы вы чувствовали себя желанным гостем с первой секунды.",
      promisesTitle: "Наши обещания каждому гостю",
      promises: [
        {
          title: "Акустический покой",
          desc: "Тройные стеклопакеты и звукопоглощающие панели — городской шум остаётся снаружи.",
        },
        {
          title: "Скорость и связь",
          desc: "Бесплатный Wi-Fi до 1 Гбит/с в номерах, библиотеке и на террасе без ограничений.",
        },
        {
          title: "Честный подсчёт",
          desc: "Сразу видите итог за часы или сутки, за взрослых и детей, плюс -15% на первый заезд.",
        },
        {
          title: "Добрая забота 24/7",
          desc: "Наши менеджеры и регистраторы всегда на связи по прямому номеру и рады помочь.",
        },
      ],
    },
    rooms: {
      eyebrow: "Коллекция номеров",
      title: "Много комнат. Разные ракурсы. Единая тишина.",
      subtitle:
        "Переключайте ракурсы фотографий, сравнивайте уровень шумоподавления и выбирайте подходящий формат проживания — на несколько часов или на несколько дней.",
      adultRate: "Взрослый",
      childRate: "Ребёнок",
      perHour: "/ час",
      perDay: "/ сутки",
      maxGuests: "До {n} гостей",
      sqm: "{n} м²",
      selectRoom: "Выбрать для расчёта",
      galleryAngles: "Ракурс:",
    },
    booking: {
      eyebrow: "Календарь и калькулятор",
      title: "Мгновенный расчёт и бронь номера",
      subtitle:
        "Выберите даты в календаре, укажите количество взрослых и детей, режим (по часам или суткам) и активируйте скидку первого визита.",
      calendarTitle: "Календарь занятости и дат",
      available: "Свободно",
      busy: "Есть бронь",
      selected: "Выбрано",
      stayMode: "Формат проживания",
      hourly: "По часам",
      daily: "По суткам",
      hoursLabel: "Количество часов",
      daysLabel: "Количество суток",
      adults: "Взрослые",
      children: "Дети (до 12 лет)",
      totalPeople: "Всего людей в брони",
      firstVisit: "Это мой первый визит в MidHotel",
      firstVisitNote: "Мгновенная скидка -15% от общей суммы проживания",
      payingBreakdown: "Детализация оплаты по гостям",
      adultsPaying: "За взрослых",
      childrenPaying: "За детей",
      basePrice: "Базовая стоимость",
      discountLabel: "Скидка за 1-й визит (-15%)",
      finalPrice: "Итого к оплате",
      guestName: "Ваше имя",
      guestPhone: "Телефон для связи",
      guestEmail: "Email (необязательно)",
      registrarSelect: "Выберите регистратора",
      submitBtn: "Подтвердить бронь в базе",
      successTitle: "Бронь успешно сохранена!",
      successDesc: "Счётчик гостей обновлён. Ваш регистратор свяжется с вами в ближайшее время.",
      checkIn: "Заезд",
      checkOut: "Выезд",
    },
    library: {
      eyebrow: "Тихая библиотека",
      title: "Собственная библиотека книг для души и вдохновения",
      subtitle:
        "Уютный салон из натурального дуба с креслами букли и подборкой книг на русском, английском и узбекском языках. Доступна круглосуточно всем гостям.",
      searchPlaceholder: "Поиск книги или автора...",
      allLanguages: "Все языки",
      shelf: "Полка",
      available: "В наличии",
    },
    terrace: {
      eyebrow: "Пространство наверху",
      title: "Тёплая терраса с видом на вечерний город",
      subtitle:
        "Идеальное место для утреннего кофе, работы на свежем воздухе под быстрым Wi-Fi или неспешного бокала вина на закате.",
      features: [
        "Мягкие бежевые диваны и пледы",
        "Тёплое архитектурное освещение",
        "Покрытие Wi-Fi 1 Гбит/с на всей террасе",
        "Круглосуточный заказ чая и десертов",
      ],
    },
    nearby: {
      eyebrow: "Вокруг отеля",
      title: "Рестораны, караоке и развлечения в двух шагах",
      subtitle:
        "Наслаждайтесь насыщенной вечерней жизнью квартала и возвращайтесь в идеальную тишину наших номеров.",
      walkMin: "{n} мин пешком",
      locationCardTitle: "Наше местоположение",
      openGoogleMaps: "Открыть в Google Maps",
      openYandexMaps: "Открыть в Яндекс Картах",
    },
    team: {
      eyebrow: "Добрая администрация",
      title: "Менеджеры и регистраторы бронирования",
      subtitle:
        "Живое человеческое общение без автоответчиков. Позвоните любому регистратору напрямую для срочного заселения или особых пожеланий.",
      directLine: "Прямой номер регистратора",
    },
    ai: {
      title: "MidHotel AI Консультант",
      subtitle: "Персональный подбор номера и расчёт",
      placeholder: "Опишите, кто едет и на сколько дней...",
      welcome:
        "Здравствуйте! Я ваш персональный AI-консультант MidHotel. Подберу идеальный тихий номер под ваш состав гостей, посчитаю стоимость со скидкой 15% и посоветую рестораны, спа или караоке рядом.",
      quickPrompts: [
        "Посоветуй номер для 2 взрослых и 1 ребёнка",
        "Какой номер самый тихий для работы?",
        "Посчитай на 3 дня со скидкой 15%",
      ],
    },
  },
  en: {
    nav: {
      about: "About",
      rooms: "Rooms",
      booking: "Book & Calculate",
      library: "Library",
      terrace: "Terrace",
      nearby: "Nearby",
      team: "Team",
      admin: "Admin Portal",
      bookNow: "Reserve Now",
    },
    hero: {
      badge: "Warm Beige Aesthetic • 24/7 Quiet Luxury",
      title1: "The Art of Silence",
      title2: "in the Heart of It All",
      subtitle:
        "MidHotel is a warm beige boutique sanctuary featuring up to -52 dB soundproofing, free gigabit Wi-Fi, a private book library, and a golden-hour rooftop terrace.",
      ctaPrimary: "Calculate & Book Stay",
      ctaSecondary: "Explore Rooms",
      totalGuestsLabel: "Total guests staying & booked right now",
      soundproofStat: "-52 dB Acoustic",
      wifiStat: "Free 1 Gbps Wi-Fi",
      discountStat: "-15% First Visit",
    },
    marquee: [
      "SOUNDPROOFED SUITES UP TO -52 DB",
      "FREE HIGH-SPEED 1 GBPS WI-FI",
      "15% OFF YOUR FIRST STAY",
      "PRIVATE CURATED BOOK LIBRARY",
      "GOLDEN-HOUR ROOFTOP TERRACE",
      "WARM & KIND 24/7 ADMINISTRATION",
      "RESTAURANTS & KARAOKE 2 MIN AWAY",
    ],
    about: {
      eyebrow: "MidHotel Philosophy",
      title: "Where beige serenity meets heartfelt hospitality",
      p1: "We crafted MidHotel for travelers who value calm aesthetics, restorative sleep, and genuine human warmth. While fine dining, jazz, and karaoke thrive just two minutes away, your room remains a haven of studio-grade silence.",
      p2: "Enjoy instant transparent hourly or daily pricing, separate fair rates for adults and children, direct access to our kind registrars, and an integrated AI concierge.",
      promisesTitle: "Our Promise to Every Guest",
      promises: [
        {
          title: "Acoustic Sanctuary",
          desc: "Triple-glazed windows and oak acoustic panels keep city noise completely outside.",
        },
        {
          title: "Effortless Speed",
          desc: "Complimentary 1 Gbps Wi-Fi across all rooms, the library, and the rooftop terrace.",
        },
        {
          title: "Instant Clarity",
          desc: "See exact adult & child totals in real time, plus an automatic 15% first-visit discount.",
        },
        {
          title: "Kind Care 24/7",
          desc: "Our managers and registrars answer directly by phone whenever you need assistance.",
        },
      ],
    },
    rooms: {
      eyebrow: "Room Collection",
      title: "Multiple Suites. Every Angle. Total Quiet.",
      subtitle:
        "Switch between architectural photo angles, compare soundproofing ratings, and choose hourly or daily stays.",
      adultRate: "Adult",
      childRate: "Child",
      perHour: "/ hr",
      perDay: "/ night",
      maxGuests: "Up to {n} guests",
      sqm: "{n} m²",
      selectRoom: "Select for Calculator",
      galleryAngles: "Angle:",
    },
    booking: {
      eyebrow: "Calendar & Calculator",
      title: "Instant Price Calculator & Booking",
      subtitle:
        "Pick your dates on the availability calendar, set adults and children counts, choose hourly or daily stay, and apply your first-visit privilege.",
      calendarTitle: "Availability Calendar",
      available: "Available",
      busy: "Booked",
      selected: "Selected",
      stayMode: "Stay Format",
      hourly: "Hourly",
      daily: "Daily",
      hoursLabel: "Number of Hours",
      daysLabel: "Number of Nights",
      adults: "Adults",
      children: "Children (under 12)",
      totalPeople: "Total Guests",
      firstVisit: "This is my first stay at MidHotel",
      firstVisitNote: "Instant -15% first-visit discount applied to total",
      payingBreakdown: "Guest Pricing Breakdown",
      adultsPaying: "Adults subtotal",
      childrenPaying: "Children subtotal",
      basePrice: "Base total",
      discountLabel: "First-visit discount (-15%)",
      finalPrice: "Final Total",
      guestName: "Full Name",
      guestPhone: "Phone Number",
      guestEmail: "Email (optional)",
      registrarSelect: "Assign Registrar",
      submitBtn: "Confirm Booking",
      successTitle: "Booking Confirmed!",
      successDesc: "Guest counter updated. Your registrar will reach out shortly.",
      checkIn: "Check-in",
      checkOut: "Check-out",
    },
    library: {
      eyebrow: "Private Library",
      title: "A Curated Book Library for Slow Evenings",
      subtitle:
        "Floor-to-ceiling oak bookshelves, bouclé armchairs, and editions in Russian, English, and Uzbek—open 24/7 for our guests.",
      searchPlaceholder: "Search title or author...",
      allLanguages: "All",
      shelf: "Shelf",
      available: "Available",
    },
    terrace: {
      eyebrow: "Rooftop Terrace",
      title: "Golden-Hour Terrace Above the City",
      subtitle:
        "Morning espresso, remote work with gigabit Wi-Fi, or sunset conversations surrounded by warm lanterns.",
      features: [
        "Plush beige lounge seating & throws",
        "Warm architectural evening lighting",
        "Full 1 Gbps Wi-Fi coverage",
        "24/7 tea & dessert service",
      ],
    },
    nearby: {
      eyebrow: "Neighborhood",
      title: "Dining, Karaoke & Entertainment Steps Away",
      subtitle:
        "Explore vibrant restaurants and karaoke lounges nearby, then return to peaceful silence.",
      walkMin: "{n} min walk",
      locationCardTitle: "Our Location",
      openGoogleMaps: "Open in Google Maps",
      openYandexMaps: "Open in Yandex Maps",
    },
    team: {
      eyebrow: "Kind Administration",
      title: "Your Managers & Booking Registrars",
      subtitle:
        "Real people, warm service. Call any registrar directly for instant reservations or special arrangements.",
      directLine: "Direct Registrar Line",
    },
    ai: {
      title: "MidHotel AI Consultant",
      subtitle: "Personal suite matching & pricing",
      placeholder: "Tell me your dates & guests...",
      welcome:
        "Hello! I'm your personal MidHotel AI Consultant. I can recommend the ideal soundproof suite for your group, calculate your stay with the 15% first-visit discount, and suggest nearby dining or spa.",
      quickPrompts: [
        "Recommend a suite for 2 adults & 1 child",
        "Which room is quietest for work?",
        "Calculate 3 nights with 15% off",
      ],
    },
  },
  uz: {
    nav: {
      about: "Biz haqimizda",
      rooms: "Xonalar",
      booking: "Bron va hisob",
      library: "Kutubxona",
      terrace: "Terrasa",
      nearby: "Atrofda",
      team: "Ma'muriyat",
      admin: "Boshqaruv paneli",
      bookNow: "Bron qilish",
    },
    hero: {
      badge: "Bej estetika • 24/7 Sokinlik va xizmat",
      title1: "Sokinlik san'ati",
      title2: "shahar markazida",
      subtitle:
        "MidHotel — -52 dB shovqin izolyatsiyasi, bepul gigabit Wi-Fi, shaxsiy kutubxona va tomdagi go'zal terrasaga ega iliq bej rangdagi butik-mehmonxona.",
      ctaPrimary: "Narxni hisoblash va bron",
      ctaSecondary: "Xonalarni ko'rish",
      totalGuestsLabel: "Hozir mehmonxonadagi va brondagi mehmonlar",
      soundproofStat: "-52 dB Sokinlik",
      wifiStat: "Bepul 1 Gbit/s Wi-Fi",
      discountStat: "-15% Birinchi tashrif",
    },
    marquee: [
      "HAR BIR XONADA SHOVQIN IZOLYATSIYASI",
      "BEPUL TEZKOR 1 GBIT/S WI-FI",
      "BIRINCHI TASHRIF UCHUN 15% CHEGIRMA",
      "ALOHIDA KITOB KUTUBXONASI",
      "TOMDAGI PANORAMALI TERRASA",
      "24/7 SAMIMIY MA'MURIYAT",
      "RESTORAN VA KARAOKE 2 DAQIQADA",
    ],
    about: {
      eyebrow: "MidHotel Falsafasi",
      title: "Bej shinamlik va yuksak mehmondo'stlik uyg'unligi",
      p1: "Biz MidHotel'ni go'zal estetika, tinch uyqu va samimiy munosabatni qadrlaydiganlar uchun yaratdik. Ikki qadam narida restoranlar va karaoke qizg'in bo'lsa-da, xonangizda to'liq sokinlik hukm suradi.",
      p2: "Soatlik va kunlik aniq hisob-kitob, kattalar va bolalar uchun alohida adolatli tariflar, mehribon registratorlar va aqlli AI-konsyerj xizmatingizda.",
      promisesTitle: "Har bir mehmonga va'damiz",
      promises: [
        {
          title: "Akustik sokinlik",
          desc: "Uch qavatli oynalar va eman panellari shahar shovqinini tashqarida qoldiradi.",
        },
        {
          title: "Tezkor aloqa",
          desc: "Barcha xonalar, kutubxona va terrasada cheklovsiz bepul 1 Gbit/s Wi-Fi.",
        },
        {
          title: "Shaffof hisob",
          desc: "Kattalar va bolalar uchun narxni darhol ko'ring, birinchi tashrifga -15% chegirma oling.",
        },
        {
          title: "24/7 G'amxo'rlik",
          desc: "Menejer va registratorlarimiz har doim to'g'ridan-to'g'ri aloqada.",
        },
      ],
    },
    rooms: {
      eyebrow: "Xonalar kolleksiyasi",
      title: "Ko'p xonalar. Turli rakurslar. Yagona sokinlik.",
      subtitle:
        "Turli rakursdagi suratlarni ko'ring, shovqin izolyatsiyasini solishtiring va soatlik yoki kunlik qolishni tanlang.",
      adultRate: "Katta",
      childRate: "Bola",
      perHour: "/ soat",
      perDay: "/ kun",
      maxGuests: "{n} tagacha mehmon",
      sqm: "{n} m²",
      selectRoom: "Hisob uchun tanlash",
      galleryAngles: "Rakurs:",
    },
    booking: {
      eyebrow: "Kalendar va kalkulyator",
      title: "Darhol narx hisoblash va bron qilish",
      subtitle:
        "Kalendardan sanalarni tanlang, kattalar va bolalar sonini belgilang va birinchi tashrif chegirmasini yoqing.",
      calendarTitle: "Bandlik kalendari",
      available: "Bo'sh",
      busy: "Band",
      selected: "Tanlangan",
      stayMode: "Qolish turi",
      hourly: "Soatlik",
      daily: "Kunlik",
      hoursLabel: "Soatlar soni",
      daysLabel: "Kunlar soni",
      adults: "Kattalar",
      children: "Bolalar (12 yoshgacha)",
      totalPeople: "Jami mehmonlar soni",
      firstVisit: "Bu MidHotel'ga birinchi tashrifim",
      firstVisitNote: "Umumiy summadan -15% chegirma qo'llaniladi",
      payingBreakdown: "Mehmonlar bo'yicha to'lov tafsiloti",
      adultsPaying: "Kattalar uchun",
      childrenPaying: "Bolalar uchun",
      basePrice: "Asosiy summa",
      discountLabel: "1-tashrif chegirmasi (-15%)",
      finalPrice: "Jami to'lov",
      guestName: "Ismingiz",
      guestPhone: "Telefon raqamingiz",
      guestEmail: "Email (ixtiyoriy)",
      registrarSelect: "Registratorni tanlang",
      submitBtn: "Bronni tasdiqlash",
      successTitle: "Bron muvaffaqiyatli saqlandi!",
      successDesc: "Mehmonlar hisoblagichi yangilandi. Registrator tez orada bog'lanadi.",
      checkIn: "Kirish",
      checkOut: "Chiqish",
    },
    library: {
      eyebrow: "Sokin kutubxona",
      title: "Ilhom va dam olish uchun shaxsiy kutubxona",
      subtitle:
        "Tabiiy eman javonlar, yumshoq kreslolar va o'zbek, rus, ingliz tillaridagi kitoblar 24/7 ochiq.",
      searchPlaceholder: "Kitob yoki muallifni qidiring...",
      allLanguages: "Barchasi",
      shelf: "Javon",
      available: "Mavjud",
    },
    terrace: {
      eyebrow: "Tomdagi makon",
      title: "Kechki shahar manzarali iliq terrasa",
      subtitle:
        "Ertalabki qahva, tezkor Wi-Fi ostida ishlash yoki quyosh botishida dam olish uchun ajoyib joy.",
      features: [
        "Yumshoq bej divanlar",
        "Iliq me'moriy yoritish",
        "Butun terrasada 1 Gbit/s Wi-Fi",
        "24/7 choy va shirinliklar",
      ],
    },
    nearby: {
      eyebrow: "Atrofda",
      title: "Restoran, karaoke va ko'ngilochar maskanlar yaqinida",
      subtitle:
        "Kechki hayotdan zavqlaning va xonangizdagi to'liq sokinlikka qayting.",
      walkMin: "{n} daqiqa piyoda",
      locationCardTitle: "Bizning manzil",
      openGoogleMaps: "Google Maps'da ochish",
      openYandexMaps: "Yandex Maps'da ochish",
    },
    team: {
      eyebrow: "Samimiy ma'muriyat",
      title: "Menejerlar va bron registratorlari",
      subtitle:
        "Tezkor joylashish yoki maxsus istaklar uchun istalgan registratorga to'g'ridan-to'g'ri qo'ng'iroq qiling.",
      directLine: "Registrator raqami",
    },
    ai: {
      title: "MidHotel AI Konsultant",
      subtitle: "Shaxsiy xona tanlash va hisob-kitob",
      placeholder: "Mehmonlar soni va kunlarni yozing...",
      welcome:
        "Assalomu alaykum! Men MidHotel shaxsiy AI-konsultantiman. Mehmonlar soniga qarab eng mos sokin xonani tanlab beraman, 15% chegirma bilan narxni hisoblayman va atrofdagi maskanlarni tavsiya qilaman.",
      quickPrompts: [
        "2 katta va 1 bola uchun xona tavsiya qiling",
        "Ishlash uchun eng sokin xona qaysi?",
        "3 kunlik narxni 15% chegirma bilan hisobla",
      ],
    },
  },
};
