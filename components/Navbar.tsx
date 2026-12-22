"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ShieldCheck,
  Users,
  X,
  Utensils,
  Mic2,
  Waves,
  Sparkles,
  Phone,
  ArrowUpRight,
  VolumeX,
  Calendar as CalendarIcon,
  Minus,
  Plus,
  CheckCircle2,
} from "lucide-react";
import {
  FIRST_VISIT_DISCOUNT_PERCENT,
  NEARBY_PLACES,
  ROOMS_DATA,
  type BookingRecord,
  type Language,
  type RoomItem,
} from "@/lib/data";
import { TRANSLATIONS } from "@/lib/i18n";

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  totalGuests: number;
  onQuickSelectRoom?: (room: RoomItem) => void;
  onQuickBook?: (
    booking: Omit<BookingRecord, "id" | "createdAt">
  ) => Promise<BookingRecord>;
  onOpenBookingModal?: () => void;
}

const QUICK_DAYS = Array.from({ length: 14 }, (_, i) => {
  const day = 22 + i;
  if (day <= 31) {
    return { iso: `2026-12-${String(day).padStart(2, "0")}`, label: String(day), m: "DEC" };
  }
  const jan = day - 31;
  return { iso: `2027-01-${String(jan).padStart(2, "0")}`, label: String(jan), m: "JAN" };
});

export function Navbar({
  lang,
  setLang,
  totalGuests,
  onQuickSelectRoom,
  onQuickBook,
  onOpenBookingModal,
}: NavbarProps) {
  const t = TRANSLATIONS[lang].nav;
  const langs: Language[] = ["ru", "en", "uz"];
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHover, setActiveHover] = useState<
    null | "rooms" | "nearby" | "book"
  >(null);

  const headerRef = useRef<HTMLElement>(null);

  // Close any open dropdown or mobile menu when tapping/clicking outside or pressing Escape
  useEffect(() => {
    const handleOutside = (e: Event) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveHover(null);
        setMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveHover(null);
        setMenuOpen(false);
      }
    };
    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("touchstart", handleOutside, { passive: true });
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  // Quick hover-calendar booking state
  const [quickRoomId, setQuickRoomId] = useState(ROOMS_DATA[0].id);
  const [quickCheckIn, setQuickCheckIn] = useState("2026-12-22");
  const [quickCheckOut, setQuickCheckOut] = useState("2026-12-24");
  const [quickAdults, setQuickAdults] = useState(2);
  const [quickChildren, setQuickChildren] = useState(0);
  const [quickName, setQuickName] = useState("");
  const [quickPhone, setQuickPhone] = useState("");
  const [quickBooked, setQuickBooked] = useState(false);
  const [quickBusy, setQuickBusy] = useState(false);

  const quickRoom =
    ROOMS_DATA.find((r) => r.id === quickRoomId) ?? ROOMS_DATA[0];
  const quickDays = Math.max(
    1,
    Math.round(
      (new Date(quickCheckOut).getTime() - new Date(quickCheckIn).getTime()) /
        (1000 * 60 * 60 * 24)
    ) || 1
  );
  const quickBase =
    (quickAdults * quickRoom.adultDailyRate +
      quickChildren * quickRoom.childDailyRate) *
    quickDays;
  const quickFinal =
    quickBase * (1 - FIRST_VISIT_DISCOUNT_PERCENT / 100);

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickName.trim() || !quickPhone.trim() || !onQuickBook) return;
    setQuickBusy(true);
    try {
      await onQuickBook({
        guestName: quickName.trim(),
        guestPhone: quickPhone.trim(),
        guestEmail: "",
        roomId: quickRoom.id,
        roomName: quickRoom.name[lang],
        checkIn: quickCheckIn,
        checkOut: quickCheckOut,
        stayMode: "daily",
        durationUnits: quickDays,
        adultsCount: quickAdults,
        childrenCount: quickChildren,
        isFirstVisit: true,
        discountPercent: FIRST_VISIT_DISCOUNT_PERCENT,
        baseTotal: quickBase,
        finalTotal: Number(quickFinal.toFixed(2)),
        status: "confirmed",
        registrarName: "MidHotel Direct",
        registrarPhone: "+998 90 123-45-67",
      });
      setQuickBooked(true);
      setQuickName("");
      setQuickPhone("");
    } finally {
      setQuickBusy(false);
    }
  };

  const menuLinks = [
    { href: "#about", label: t.about },
    { href: "#rooms", label: t.rooms },
    { href: "#library", label: t.library },
    { href: "#terrace", label: t.terrace },
    { href: "#nearby", label: t.nearby },
    { href: "#team", label: t.team },
  ];

  const getCategoryIcon = (cat: string) => {
    if (cat === "restaurant") return Utensils;
    if (cat === "karaoke") return Mic2;
    if (cat === "spa") return Waves;
    return Sparkles;
  };

  return (
    <header ref={headerRef} className="fixed top-0 inset-x-0 z-50 px-4 sm:px-8 pt-4">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-7xl rounded-full border border-[#d4af37]/45 bg-[#faf7f0]/92 backdrop-blur-md px-4 sm:px-6 py-2.5 shadow-[0_10px_35px_-15px_rgba(28,24,19,0.22)] flex items-center justify-between gap-4 relative"
      >
        {/* Brand */}
        <a
          href="#top"
          onClick={() => {
            setActiveHover(null);
            setMenuOpen(false);
          }}
          className="flex items-center gap-3 group shrink-0"
        >
          <div className="relative h-10 w-10 overflow-hidden rounded-full border border-[#d4af37]/80 shadow-sm">
            <img
              src="/images/midhotel-logo.jpg"
              alt="MidHotel Avatar"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          <div className="leading-none">
            <span className="font-display text-xl font-semibold tracking-tight text-[#1c1813] block">
              MidHotel
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#a8842a]">
              Golden Diamond
            </span>
          </div>
        </a>

        {/* Interactive Hover & Tap Menus: Номера / Рядом / Забронировать */}
        <div className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#2a241b]">
          {/* Номера */}
          <div
            className="relative py-2"
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setActiveHover("rooms");
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") setActiveHover(null);
            }}
          >
            <button
              type="button"
              onClick={() =>
                setActiveHover((prev) => (prev === "rooms" ? null : "rooms"))
              }
              className="inline-flex items-center gap-1.5 hover:text-[#a8842a] transition-colors whitespace-nowrap uppercase tracking-[0.18em] cursor-pointer"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#d4af37]" />
              {t.rooms}
            </button>

            <AnimatePresence>
              {activeHover === "rooms" && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50"
                >
                  <div className="w-[580px] rounded-3xl border border-[#d4af37]/45 bg-[#faf7f0]/98 backdrop-blur-xl p-5 shadow-[0_30px_70px_-20px_rgba(28,24,19,0.38)]">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a8842a]">
                        {lang === "ru"
                          ? "Уникальные номера и 3D-тур"
                          : "Unique Suites & 3D Tour"}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveHover(null)}
                        className="h-6 w-6 rounded-full bg-[#f2ead9] flex items-center justify-center text-[#1c1813] cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1">
                      {ROOMS_DATA.slice(0, 4).map((room) => (
                        <a
                          key={room.id}
                          href="#rooms"
                          onClick={() => {
                            onQuickSelectRoom?.(room);
                            setActiveHover(null);
                          }}
                          className="group/item relative overflow-hidden rounded-2xl border border-[#d4af37]/30 bg-[#f2ead9] h-28 flex items-end p-3"
                        >
                          <img
                            src={room.imageUrl}
                            alt={room.name[lang]}
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover/item:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#1c1813]/88 via-[#1c1813]/30 to-transparent" />
                          <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#faf7f0]/90 px-2 py-0.5 text-[10px] font-semibold text-[#1c1813]">
                            <VolumeX className="h-3 w-3 text-[#a8842a]" />
                            -{room.soundproofDb} dB
                          </span>
                          <div className="relative z-10 text-left normal-case tracking-normal">
                            <div className="text-xs font-semibold text-[#faf7f0] leading-tight">
                              {room.name[lang]}
                            </div>
                            <div className="text-[10px] text-[#e8cd79] font-medium mt-0.5">
                              До {room.maxGuests} гостей • ${room.adultDailyRate}/сут
                            </div>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Рядом */}
          <div
            className="relative py-2"
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setActiveHover("nearby");
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") setActiveHover(null);
            }}
          >
            <button
              type="button"
              onClick={() =>
                setActiveHover((prev) => (prev === "nearby" ? null : "nearby"))
              }
              className="inline-flex items-center gap-1.5 hover:text-[#a8842a] transition-colors whitespace-nowrap uppercase tracking-[0.18em] cursor-pointer"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#d4af37]" />
              {t.nearby}
            </button>

            <AnimatePresence>
              {activeHover === "nearby" && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50"
                >
                  <div className="w-[560px] rounded-3xl border border-[#d4af37]/45 bg-[#faf7f0]/98 backdrop-blur-xl p-5 shadow-[0_30px_70px_-20px_rgba(28,24,19,0.38)]">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a8842a]">
                        {lang === "ru"
                          ? "Что есть рядом (2–5 мин пешком)"
                          : lang === "uz"
                          ? "Atrofda nimalar bor (2–5 daqiqa)"
                          : "What is nearby (2–5 min walk)"}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveHover(null)}
                        className="h-6 w-6 rounded-full bg-[#f2ead9] flex items-center justify-center text-[#1c1813] cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {NEARBY_PLACES.map((place, idx) => {
                        const Icon = getCategoryIcon(place.category);
                        return (
                          <a
                            key={place.id}
                            href="#nearby"
                            onClick={() => setActiveHover(null)}
                            className="group/item relative overflow-hidden rounded-2xl border border-[#d4af37]/30 bg-[#f2ead9] h-32 flex items-end p-3"
                          >
                            <img
                              src={place.imageUrl}
                              alt={place.name}
                              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover/item:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1c1813]/90 via-[#1c1813]/35 to-transparent" />
                            <motion.div
                              animate={{ y: [0, -4, 0] }}
                              transition={{
                                duration: 2.8,
                                repeat: Infinity,
                                delay: idx * 0.3,
                                ease: "easeInOut",
                              }}
                              className="absolute top-2.5 right-2.5 h-7 w-7 rounded-full bg-[#faf7f0]/95 text-[#a8842a] flex items-center justify-center shadow"
                            >
                              <Icon className="h-3.5 w-3.5" />
                            </motion.div>
                            <div className="relative z-10 text-left normal-case tracking-normal">
                              <div className="text-xs font-semibold text-[#faf7f0] leading-tight">
                                {place.name}
                              </div>
                              <div className="text-[10px] text-[#e8cd79] font-medium mt-0.5">
                                {place.walkMinutes} мин • {place.hours}
                              </div>
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Забронировать -> Full Mini Calendar + Instant Booking */}
          <div
            className="relative py-2"
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") {
                setActiveHover("book");
                setQuickBooked(false);
              }
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") setActiveHover(null);
            }}
          >
            <button
              type="button"
              onClick={() => {
                setQuickBooked(false);
                setActiveHover((prev) => (prev === "book" ? null : "book"));
              }}
              className="inline-flex items-center gap-1.5 hover:text-[#a8842a] transition-colors whitespace-nowrap uppercase tracking-[0.18em] cursor-pointer"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#d4af37]" />
              {t.bookNow}
            </button>

            <AnimatePresence>
              {activeHover === "book" && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute right-0 top-full pt-3 z-50"
                >
                  <div className="w-[410px] rounded-3xl border border-[#d4af37]/55 bg-[#faf7f0]/98 backdrop-blur-xl p-5 shadow-[0_30px_70px_-20px_rgba(28,24,19,0.45)] space-y-3.5 normal-case tracking-normal">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#a8842a]">
                        <CalendarIcon className="h-3.5 w-3.5" />
                        {lang === "ru"
                          ? "Календарь и быстрая бронь"
                          : "Calendar & Quick Booking"}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveHover(null)}
                        className="h-6 w-6 rounded-full bg-[#f2ead9] flex items-center justify-center text-[#1c1813] cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <select
                      value={quickRoomId}
                      onChange={(e) => setQuickRoomId(e.target.value)}
                      className="w-full rounded-xl bg-[#f2ead9] border border-[#d4af37]/35 px-3 py-2 text-xs font-semibold text-[#1c1813]"
                    >
                      {ROOMS_DATA.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.name[lang]} (до {r.maxGuests} чел. • ${r.adultDailyRate}/сут)
                        </option>
                      ))}
                    </select>

                    <div className="grid grid-cols-7 gap-1">
                      {QUICK_DAYS.map((d) => {
                        const selected =
                          d.iso >= quickCheckIn && d.iso <= quickCheckOut;
                        return (
                          <button
                            key={d.iso}
                            type="button"
                            onClick={() => {
                              if (d.iso <= quickCheckIn) {
                                setQuickCheckIn(d.iso);
                                setQuickCheckOut(d.iso);
                              } else {
                                setQuickCheckOut(d.iso);
                              }
                            }}
                            className={`rounded-lg py-1.5 text-center border text-[10px] font-semibold transition-all cursor-pointer ${
                              selected
                                ? "bg-[#1c1813] text-[#e8cd79] border-[#d4af37]"
                                : "bg-[#f2ead9]/60 text-[#1c1813] border-[#d4af37]/20 hover:border-[#d4af37]"
                            }`}
                          >
                            <span className="block text-[8px] opacity-70">{d.m}</span>
                            {d.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="date"
                        min="2026-12-17"
                        max="3000-12-31"
                        value={quickCheckIn}
                        onChange={(e) => setQuickCheckIn(e.target.value)}
                        className="rounded-xl bg-[#f2ead9] border border-[#d4af37]/30 px-2.5 py-1.5 text-[11px] font-semibold text-[#1c1813]"
                      />
                      <input
                        type="date"
                        min={quickCheckIn}
                        max="3000-12-31"
                        value={quickCheckOut}
                        onChange={(e) => setQuickCheckOut(e.target.value)}
                        className="rounded-xl bg-[#f2ead9] border border-[#d4af37]/30 px-2.5 py-1.5 text-[11px] font-semibold text-[#1c1813]"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-1.5 bg-[#f2ead9] rounded-full px-2.5 py-1">
                        <span>Взр:</span>
                        <button
                          type="button"
                          onClick={() => setQuickAdults((a) => Math.max(1, a - 1))}
                          className="cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-bold">{quickAdults}</span>
                        <button
                          type="button"
                          onClick={() => setQuickAdults((a) => Math.min(6, a + 1))}
                          className="cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <div className="flex items-center gap-1.5 bg-[#f2ead9] rounded-full px-2.5 py-1">
                        <span>Дет:</span>
                        <button
                          type="button"
                          onClick={() => setQuickChildren((c) => Math.max(0, c - 1))}
                          className="cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-bold">{quickChildren}</span>
                        <button
                          type="button"
                          onClick={() => setQuickChildren((c) => Math.min(6, c + 1))}
                          className="cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <div className="font-display text-xl font-bold text-[#a8842a]">
                        ${quickFinal.toFixed(0)}
                      </div>
                    </div>

                    {quickBooked ? (
                      <div className="rounded-2xl bg-[#1c1813] text-[#e8cd79] p-3 text-xs flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                        <span>Бронь подтверждена и добавлена в календарь!</span>
                      </div>
                    ) : (
                      <form onSubmit={handleQuickSubmit} className="space-y-2">
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            required
                            value={quickName}
                            onChange={(e) => setQuickName(e.target.value)}
                            placeholder="Ваше имя"
                            className="rounded-xl bg-[#f2ead9]/70 border border-[#d4af37]/30 px-3 py-2 text-xs text-[#1c1813]"
                          />
                          <input
                            type="tel"
                            required
                            value={quickPhone}
                            onChange={(e) => setQuickPhone(e.target.value)}
                            placeholder="Телефон"
                            className="rounded-xl bg-[#f2ead9]/70 border border-[#d4af37]/30 px-3 py-2 text-xs text-[#1c1813]"
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={quickBusy}
                          className="w-full inline-flex items-center justify-center gap-2 rounded-full diamond-gradient px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#1c1813] shadow hover:brightness-105 transition-all cursor-pointer"
                        >
                          {quickBusy ? "..." : "Забронировать сейчас"}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </form>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setActiveHover(null);
                        onOpenBookingModal?.();
                      }}
                      className="w-full text-center text-[11px] font-semibold text-[#a8842a] hover:underline cursor-pointer"
                    >
                      {lang === "ru"
                        ? "Открыть расширенный расчёт (часы / до 3000 г. / Навсегда)"
                        : "Open full calculator (hourly / 3000 / Forever)"}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Corner: Live Guests + 3-Line Burger Menu Button */}
        <div className="flex items-center gap-2.5">
          <div
            title={TRANSLATIONS[lang].hero.totalGuestsLabel}
            className="flex items-center gap-1.5 rounded-full bg-[#f2ead9] border border-[#d4af37]/35 px-3 py-1.5 text-xs font-semibold text-[#1c1813]"
          >
            <span className="h-2 w-2 rounded-full bg-[#d4af37] animate-pulse" />
            <Users className="h-3.5 w-3.5 text-[#a8842a]" />
            <span>{totalGuests}</span>
          </div>

          <button
            type="button"
            aria-label="Open menu"
            onClick={() => {
              setActiveHover(null);
              setMenuOpen((o) => !o);
            }}
            className="h-10 w-10 rounded-full bg-[#1c1813] border border-[#d4af37]/60 text-[#faf7f0] flex flex-col items-center justify-center gap-1.5 hover:bg-[#2a241b] transition-colors cursor-pointer shrink-0"
          >
            {menuOpen ? (
              <X className="h-4 w-4 text-[#d4af37]" />
            ) : (
              <>
                <span className="block w-4 h-[1.5px] bg-[#d4af37] rounded-full" />
                <span className="block w-4 h-[1.5px] bg-[#d4af37] rounded-full" />
                <span className="block w-4 h-[1.5px] bg-[#d4af37] rounded-full" />
              </>
            )}
          </button>
        </div>
      </motion.nav>

      {/* Right-Corner Unified Burger Panel (Works seamlessly on Phone & Desktop) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-7xl flex justify-end mt-3"
          >
            <div className="w-full sm:w-80 rounded-3xl border border-[#d4af37]/50 bg-[#faf7f0]/98 backdrop-blur-xl p-6 shadow-[0_30px_70px_-20px_rgba(28,24,19,0.38)] space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a8842a]">
                  Language
                </span>
                <div className="flex items-center rounded-full bg-[#f2ead9] p-0.5">
                  {langs.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setLang(item)}
                      className={`relative px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-full transition-colors cursor-pointer ${
                        lang === item ? "text-[#faf7f0]" : "text-[#5a534a]"
                      }`}
                    >
                      {lang === item && (
                        <span className="absolute inset-0 rounded-full bg-[#1c1813]" />
                      )}
                      <span className="relative z-10">{item}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1 border-y border-[#e6dac2] py-3">
                {menuLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-[#1c1813] hover:bg-[#f2ead9] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#a8842a]" />
                  </a>
                ))}
              </div>

              <div className="space-y-2.5">
                <Link
                  href="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#d4af37]/60 px-4 py-2.5 text-xs font-semibold text-[#1c1813] hover:bg-[#1c1813] hover:text-[#faf7f0] transition-colors"
                >
                  <ShieldCheck className="h-4 w-4 text-[#d4af37]" />
                  {t.admin}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenBookingModal?.();
                  }}
                  className="w-full inline-flex items-center justify-center rounded-full diamond-gradient px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#1c1813] hover:brightness-105 transition-all cursor-pointer"
                >
                  {t.bookNow}
                </button>
                <a
                  href="tel:+998901234567"
                  className="flex items-center justify-center gap-1.5 text-xs text-[#5c554c] hover:text-[#1c1813] pt-1"
                >
                  <Phone className="h-3.5 w-3.5 text-[#a8842a]" />
                  +998 90 123-45-67
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
