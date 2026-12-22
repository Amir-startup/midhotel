"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar as CalendarIcon,
  Clock,
  Users,
  Sparkles,
  CheckCircle2,
  Phone,
  Minus,
  Plus,
  Infinity as InfinityIcon,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  FIRST_VISIT_DISCOUNT_PERCENT,
  ROOMS_DATA,
  type BookingRecord,
  type Language,
  type RoomItem,
} from "@/lib/data";
import { TRANSLATIONS } from "@/lib/i18n";
import { EditorialReveal } from "./Reveal";

interface BookingCalculatorProps {
  lang: Language;
  selectedRoom: RoomItem;
  onChangeRoom: (room: RoomItem) => void;
  bookings: BookingRecord[];
  onCreateBooking: (
    booking: Omit<BookingRecord, "id" | "createdAt">
  ) => Promise<BookingRecord>;
}

const FOREVER_MULTIPLIER = 365;

export function BookingCalculator({
  lang,
  selectedRoom,
  onChangeRoom,
  bookings,
  onCreateBooking,
}: BookingCalculatorProps) {
  const t = TRANSLATIONS[lang].booking;

  const [stayMode, setStayMode] = useState<"hourly" | "daily" | "forever">("daily");
  const [durationUnits, setDurationUnits] = useState<number>(2);
  const [adultsCount, setAdultsCount] = useState<number>(2);
  const [childrenCount, setChildrenCount] = useState<number>(1);
  const [isFirstVisit, setIsFirstVisit] = useState<boolean>(true);

  const [calYear, setCalYear] = useState<number>(2026);
  const [calMonth, setCalMonth] = useState<number>(11); // 0-indexed (11 = December)
  const [checkIn, setCheckIn] = useState<string>("2026-12-19");
  const [checkOut, setCheckOut] = useState<string>("2026-12-21");

  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [guestName, setGuestName] = useState<string>("");
  const [guestPhone, setGuestPhone] = useState<string>("");
  const [guestEmail, setGuestEmail] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submittedRecord, setSubmittedRecord] = useState<BookingRecord | null>(null);

  const monthNames = useMemo(
    () =>
      lang === "ru"
        ? [
            "Январь",
            "Февраль",
            "Март",
            "Апрель",
            "Май",
            "Июнь",
            "Июль",
            "Август",
            "Сентябрь",
            "Октябрь",
            "Ноябрь",
            "Декабрь",
          ]
        : [
            "January",
            "February",
            "March",
            "April",
            "May",
            "June",
            "July",
            "August",
            "September",
            "October",
            "November",
            "December",
          ],
    [lang]
  );

  const daysInMonth = useMemo(() => {
    const count = new Date(calYear, calMonth + 1, 0).getDate();
    return Array.from({ length: count }, (_, idx) => {
      const day = idx + 1;
      const iso = `${calYear}-${String(calMonth + 1).padStart(2, "0")}-${String(
        day
      ).padStart(2, "0")}`;
      return { iso, day };
    });
  }, [calYear, calMonth]);

  const busyDates = useMemo(() => {
    const set = new Set<string>();
    for (const b of bookings) {
      if (b.status === "cancelled" || b.roomId !== selectedRoom.id) continue;
      for (const d of daysInMonth) {
        if (d.iso >= b.checkIn && d.iso <= b.checkOut) {
          set.add(d.iso);
        }
      }
    }
    return set;
  }, [bookings, selectedRoom.id, daysInMonth]);

  const adultRate =
    stayMode === "hourly"
      ? selectedRoom.adultHourlyRate
      : selectedRoom.adultDailyRate;
  const childRate =
    stayMode === "hourly"
      ? selectedRoom.childHourlyRate
      : selectedRoom.childDailyRate;

  const effectiveUnits =
    stayMode === "forever" ? FOREVER_MULTIPLIER : durationUnits;

  const adultsSubtotal = adultsCount * adultRate * effectiveUnits;
  const childrenSubtotal = childrenCount * childRate * effectiveUnits;
  const baseTotal = adultsSubtotal + childrenSubtotal;
  const discountAmount = isFirstVisit
    ? (baseTotal * FIRST_VISIT_DISCOUNT_PERCENT) / 100
    : 0;
  const finalTotal = Math.max(0, Number((baseTotal - discountAmount).toFixed(2)));
  const totalPeople = adultsCount + childrenCount;

  const handleDateClick = (iso: string) => {
    if (stayMode === "forever") {
      setCheckIn(iso);
      setCheckOut("3000-12-31");
      return;
    }
    if (!checkIn || (checkIn && checkOut && iso <= checkIn)) {
      setCheckIn(iso);
      setCheckOut(iso);
      if (stayMode === "daily") setDurationUnits(1);
      return;
    }
    setCheckOut(iso);
    const start = new Date(checkIn).getTime();
    const end = new Date(iso).getTime();
    const diffDays = Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)));
    if (stayMode === "daily") {
      setDurationUnits(diffDays);
    }
  };

  const handleCheckInDateInput = (val: string) => {
    setCheckIn(val);
    if (stayMode !== "forever" && val && checkOut && checkOut > val) {
      const diff = Math.max(
        1,
        Math.round(
          (new Date(checkOut).getTime() - new Date(val).getTime()) /
            (1000 * 60 * 60 * 24)
        )
      );
      if (stayMode === "daily") setDurationUnits(diff);
    }
  };

  const handleCheckOutDateInput = (val: string) => {
    setCheckOut(val);
    if (stayMode !== "forever" && checkIn && val && val >= checkIn) {
      const diff = Math.max(
        1,
        Math.round(
          (new Date(val).getTime() - new Date(checkIn).getTime()) /
            (1000 * 60 * 60 * 24)
        )
      );
      if (stayMode === "daily") setDurationUnits(diff);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestPhone.trim()) return;
    setSubmitting(true);
    try {
      const saved = await onCreateBooking({
        guestName: guestName.trim(),
        guestPhone: guestPhone.trim(),
        guestEmail: guestEmail.trim(),
        roomId: selectedRoom.id,
        roomName: selectedRoom.name[lang],
        checkIn,
        checkOut: stayMode === "forever" ? "3000-12-31" : checkOut,
        stayMode: stayMode === "forever" ? "daily" : stayMode,
        durationUnits: effectiveUnits,
        adultsCount,
        childrenCount,
        isFirstVisit,
        discountPercent: isFirstVisit ? FIRST_VISIT_DISCOUNT_PERCENT : 0,
        baseTotal,
        finalTotal,
        status: "confirmed",
        registrarName: "MidHotel Direct",
        registrarPhone: "+998 90 123-45-67",
      });
      setSubmittedRecord(saved);
      setGuestName("");
      setGuestPhone("");
      setGuestEmail("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="booking" className="py-24 sm:py-32 px-4 sm:px-8 bg-[#faf7f0] border-t border-[#d4af37]/30">
      <div className="mx-auto max-w-7xl">
        <EditorialReveal className="max-w-3xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#a8842a] mb-3">
            {t.eyebrow}
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#1c1813] leading-[1.08] mb-5">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-[#5c554c] leading-relaxed">
            {t.subtitle}
          </p>
        </EditorialReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Room + Calendar (2026..3000) + Guests */}
          <div className="lg:col-span-7 space-y-6">
            {/* Room Selector */}
            <div className="rounded-3xl bg-[#f2ead9]/65 border border-[#d4af37]/35 p-6 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ROOMS_DATA.map((room) => {
                  const active = room.id === selectedRoom.id;
                  return (
                    <motion.button
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.99 }}
                      key={room.id}
                      type="button"
                      onClick={() => onChangeRoom(room)}
                      className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                        active
                          ? "bg-[#1c1813] text-[#faf7f0] border-[#d4af37] shadow-md"
                          : "bg-[#faf7f0] text-[#1c1813] border-[#d4af37]/30 hover:border-[#d4af37]"
                      }`}
                    >
                      <div className="font-display text-lg font-semibold leading-snug">
                        {room.name[lang]}
                      </div>
                      <div
                        className={`text-xs mt-1 ${
                          active ? "text-[#e8cd79]" : "text-[#6b6257]"
                        }`}
                      >
                        -${room.soundproofDb} dB • ${room.adultDailyRate}/day • $
                        {room.adultHourlyRate}/hr
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Calendar up to Year 3000 */}
            <div className="rounded-3xl bg-[#faf7f2] border border-[#dfd3c0] p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <CalendarIcon className="h-5 w-5 text-[#344541]" />
                  <h3 className="font-display text-2xl font-semibold text-[#282727]">
                    {t.calendarTitle}
                  </h3>
                </div>

                {/* Month & Year Controls (2026 - 3000) */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (calMonth === 0) {
                        setCalMonth(11);
                        setCalYear((y) => Math.max(2026, y - 1));
                      } else {
                        setCalMonth((m) => m - 1);
                      }
                    }}
                    className="h-8 w-8 rounded-full bg-[#ebe3d5] flex items-center justify-center hover:bg-[#dfd3c0] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <select
                    value={calMonth}
                    onChange={(e) => setCalMonth(Number(e.target.value))}
                    className="rounded-full bg-[#ebe3d5] px-3 py-1.5 text-xs font-semibold text-[#282727] cursor-pointer"
                  >
                    {monthNames.map((m, idx) => (
                      <option key={m} value={idx}>
                        {m}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min={2026}
                    max={3000}
                    value={calYear}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (val >= 2026 && val <= 3000) setCalYear(val);
                    }}
                    className="w-20 rounded-full bg-[#ebe3d5] px-3 py-1.5 text-xs font-semibold text-center text-[#282727]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (calMonth === 11) {
                        setCalMonth(0);
                        setCalYear((y) => Math.min(3000, y + 1));
                      } else {
                        setCalMonth((m) => m + 1);
                      }
                    }}
                    className="h-8 w-8 rounded-full bg-[#ebe3d5] flex items-center justify-center hover:bg-[#dfd3c0] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Check-in & Check-out Direct Date Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#f5f2ef] border border-[#e4dacb] p-3">
                  <label className="block text-[10px] uppercase tracking-wider text-[#7a6b58] mb-1">
                    {t.checkIn}
                  </label>
                  <input
                    type="date"
                    min="2026-12-17"
                    max="3000-12-31"
                    value={checkIn}
                    onChange={(e) => handleCheckInDateInput(e.target.value)}
                    className="w-full bg-transparent text-sm font-semibold text-[#282727] focus:outline-none"
                  />
                </div>
                <div className="rounded-2xl bg-[#f5f2ef] border border-[#e4dacb] p-3">
                  <label className="block text-[10px] uppercase tracking-wider text-[#7a6b58] mb-1">
                    {t.checkOut}
                  </label>
                  {stayMode === "forever" ? (
                    <div className="text-sm font-semibold text-[#344541] flex items-center gap-1.5 py-0.5">
                      <InfinityIcon className="h-4 w-4" />
                      <span>3000+ (Навсегда)</span>
                    </div>
                  ) : (
                    <input
                      type="date"
                      min={checkIn}
                      max="3000-12-31"
                      value={checkOut}
                      onChange={(e) => handleCheckOutDateInput(e.target.value)}
                      className="w-full bg-transparent text-sm font-semibold text-[#282727] focus:outline-none"
                    />
                  )}
                </div>
              </div>

              <div className="grid grid-cols-7 gap-2">
                {daysInMonth.map((d) => {
                  const isBusy = busyDates.has(d.iso);
                  const isSelected =
                    stayMode === "forever"
                      ? d.iso === checkIn
                      : d.iso >= checkIn && d.iso <= checkOut;
                  return (
                    <button
                      key={d.iso}
                      type="button"
                      onClick={() => handleDateClick(d.iso)}
                      className={`relative rounded-xl py-2 px-1 text-center border transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#344541] text-[#f5f2ef] border-[#344541] shadow-sm"
                          : isBusy
                          ? "bg-[#ebe3d5] text-[#5c554c] border-[#b89b72]"
                          : "bg-[#f5f2ef] text-[#282727] border-[#e4dacb] hover:border-[#344541]"
                      }`}
                    >
                      <span className="text-xs font-semibold">{d.day}</span>
                      {isBusy && (
                        <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-[#b89b72]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Stay Format (Hourly / Daily / Forever) & Guest Steppers */}
            <div className="rounded-3xl bg-[#faf7f2] border border-[#dfd3c0] p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#6b6257] mb-2">
                    {t.stayMode}
                  </label>
                  <div className="grid grid-cols-3 rounded-full bg-[#ebe3d5] p-1 gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        setStayMode("hourly");
                        setDurationUnits(4);
                      }}
                      className={`flex items-center justify-center gap-1 py-2 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                        stayMode === "hourly"
                          ? "bg-[#344541] text-[#f5f2ef]"
                          : "text-[#5c554c]"
                      }`}
                    >
                      <Clock className="h-3 w-3" />
                      {t.hourly}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStayMode("daily");
                        setDurationUnits(2);
                      }}
                      className={`flex items-center justify-center gap-1 py-2 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                        stayMode === "daily"
                          ? "bg-[#344541] text-[#f5f2ef]"
                          : "text-[#5c554c]"
                      }`}
                    >
                      <CalendarIcon className="h-3 w-3" />
                      {t.daily}
                    </button>
                    <button
                      type="button"
                      onClick={() => setStayMode("forever")}
                      className={`flex items-center justify-center gap-1 py-2 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                        stayMode === "forever"
                          ? "bg-[#344541] text-[#f5f2ef]"
                          : "text-[#5c554c]"
                      }`}
                    >
                      <InfinityIcon className="h-3 w-3" />
                      {lang === "ru" ? "Навсегда" : lang === "uz" ? "Doimiy" : "Forever"}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#6b6257] mb-2">
                    {stayMode === "forever"
                      ? lang === "ru"
                        ? "Тариф Навсегда (365 дн. пакет)"
                        : "Forever Plan (365d)"
                      : stayMode === "hourly"
                      ? t.hoursLabel
                      : t.daysLabel}
                  </label>
                  <div className="flex items-center justify-between rounded-full border border-[#dfd3c0] bg-[#f5f2ef] px-3 py-1.5">
                    <button
                      type="button"
                      disabled={stayMode === "forever"}
                      onClick={() => setDurationUnits((d) => Math.max(1, d - 1))}
                      className="h-8 w-8 rounded-full bg-[#ebe3d5] flex items-center justify-center hover:bg-[#dfd3c0] cursor-pointer disabled:opacity-40"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="font-semibold text-base text-[#282727]">
                      {stayMode === "forever" ? "∞" : durationUnits}
                    </span>
                    <button
                      type="button"
                      disabled={stayMode === "forever"}
                      onClick={() => setDurationUnits((d) => Math.min(365, d + 1))}
                      className="h-8 w-8 rounded-full bg-[#ebe3d5] flex items-center justify-center hover:bg-[#dfd3c0] cursor-pointer disabled:opacity-40"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Adults & Children Steppers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#e4dacb]">
                <div className="flex items-center justify-between rounded-2xl bg-[#f5f2ef] border border-[#e4dacb] p-4">
                  <div>
                    <div className="text-sm font-semibold text-[#282727]">{t.adults}</div>
                    <div className="text-xs text-[#6b6257]">
                      ${adultRate} / {stayMode === "hourly" ? "hr" : "day"}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setAdultsCount((c) => Math.max(1, c - 1))}
                      className="h-8 w-8 rounded-full bg-[#ebe3d5] flex items-center justify-center hover:bg-[#dfd3c0] cursor-pointer"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-5 text-center font-semibold">{adultsCount}</span>
                    <button
                      type="button"
                      onClick={() => setAdultsCount((c) => Math.min(6, c + 1))}
                      className="h-8 w-8 rounded-full bg-[#ebe3d5] flex items-center justify-center hover:bg-[#dfd3c0] cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-2xl bg-[#f5f2ef] border border-[#e4dacb] p-4">
                  <div>
                    <div className="text-sm font-semibold text-[#282727]">{t.children}</div>
                    <div className="text-xs text-[#344541] font-medium">
                      ${childRate} / {stayMode === "hourly" ? "hr" : "day"}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setChildrenCount((c) => Math.max(0, c - 1))}
                      className="h-8 w-8 rounded-full bg-[#ebe3d5] flex items-center justify-center hover:bg-[#dfd3c0] cursor-pointer"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-5 text-center font-semibold">{childrenCount}</span>
                    <button
                      type="button"
                      onClick={() => setChildrenCount((c) => Math.min(6, c + 1))}
                      className="h-8 w-8 rounded-full bg-[#ebe3d5] flex items-center justify-center hover:bg-[#dfd3c0] cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              <label className="flex items-center justify-between gap-4 rounded-2xl bg-[#344541]/8 border border-[#344541]/25 p-4 cursor-pointer">
                <div className="flex items-start gap-3">
                  <Sparkles className="h-5 w-5 text-[#344541] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-[#282727]">
                      {t.firstVisit}
                    </div>
                    <div className="text-xs text-[#5c554c]">{t.firstVisitNote}</div>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={isFirstVisit}
                  onChange={(e) => setIsFirstVisit(e.target.checked)}
                  className="h-5 w-5 accent-[#344541] cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* Right Column: Unified Live Calculation & Check-in Trigger */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="sticky top-24 rounded-3xl bg-[#1c1813] border border-[#d4af37]/50 text-[#faf7f0] p-6 sm:p-8 shadow-[0_25px_60px_-25px_rgba(28,24,19,0.55)] space-y-6"
            >
              <div className="flex items-center justify-between border-b border-[#d4af37]/25 pb-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#e8cd79]">
                    {t.payingBreakdown}
                  </span>
                  <h3 className="font-display text-2xl font-medium mt-1">
                    {selectedRoom.name[lang]}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 px-3 py-1.5 text-xs font-semibold">
                  <Users className="h-3.5 w-3.5 text-[#d4af37]" />
                  <span>{totalPeople}</span>
                </div>
              </div>

              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-[#f2ead9]">
                  <span>
                    {t.adultsPaying} ({adultsCount} × ${adultRate} × {effectiveUnits})
                  </span>
                  <span className="font-semibold text-[#faf7f0]">
                    ${adultsSubtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-[#f2ead9]">
                  <span>
                    {t.childrenPaying} ({childrenCount} × ${childRate} × {effectiveUnits})
                  </span>
                  <span className="font-semibold text-[#faf7f0]">
                    ${childrenSubtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-[#f2ead9] pt-2 border-t border-[#d4af37]/20">
                  <span>{t.basePrice}</span>
                  <span>${baseTotal.toFixed(2)}</span>
                </div>
                {isFirstVisit && (
                  <div className="flex justify-between text-[#e8cd79] font-medium">
                    <span>{t.discountLabel}</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex items-baseline justify-between pt-3 border-t border-[#d4af37]/30">
                  <span className="text-base font-medium">{t.finalPrice}</span>
                  <motion.span
                    key={finalTotal}
                    initial={{ scale: 0.94, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="font-display text-4xl font-semibold text-[#e8cd79]"
                  >
                    ${finalTotal.toFixed(2)}
                  </motion.span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => setModalOpen(true)}
                className="w-full rounded-full diamond-gradient text-[#1c1813] py-4 px-6 text-xs font-bold uppercase tracking-[0.16em] hover:brightness-105 transition-all cursor-pointer shadow-lg"
              >
                {lang === "ru"
                  ? "Заселиться"
                  : lang === "uz"
                  ? "Joylashtirish"
                  : "Check In Now"}
              </motion.button>

              {/* Direct Booking & Support Phones */}
              <div className="rounded-2xl bg-[#faf7f0]/6 border border-[#d4af37]/25 p-4 space-y-2 text-xs text-[#f2ead9]">
                <div className="flex items-start gap-2">
                  <Phone className="h-4 w-4 text-[#d4af37] shrink-0 mt-0.5" />
                  <span>
                    {lang === "ru"
                      ? "Если хотите забронировать по телефону — звоните: "
                      : "To book by phone, call: "}
                    <a
                      href="tel:+998901234567"
                      className="font-semibold text-[#faf7f0] underline"
                    >
                      +998 90 123-45-67
                    </a>
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <Phone className="h-4 w-4 text-[#e8cd79] shrink-0 mt-0.5" />
                  <span>
                    {lang === "ru"
                      ? "Если возникли вопросы или проблемы — служба заботы: "
                      : "For any issues or assistance: "}
                    <a
                      href="tel:+998902345678"
                      className="font-semibold text-[#faf7f0] underline"
                    >
                      +998 90 234-56-78
                    </a>
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Smooth Pop-up Check-In Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#282727]/65 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-lg rounded-3xl bg-[#faf7f2] border border-[#dfd3c0] p-6 sm:p-8 shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#344541]">
                    MidHotel Check-In
                  </span>
                  <h3 className="font-display text-3xl font-semibold text-[#282727]">
                    {selectedRoom.name[lang]}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setModalOpen(false);
                    setSubmittedRecord(null);
                  }}
                  className="h-9 w-9 rounded-full bg-[#ebe3d5] flex items-center justify-center hover:bg-[#dfd3c0] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Quick Duration / Forever selector inside Modal */}
              <div className="rounded-2xl bg-[#ebe3d5]/70 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-[#344541]">
                  <span>
                    {lang === "ru"
                      ? "На сколько дней заселение?"
                      : "How many days?"}
                  </span>
                  <span>
                    {stayMode === "forever"
                      ? "Навсегда (∞)"
                      : `${durationUnits} ${stayMode === "hourly" ? "ч" : "дн."}`}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[1, 3, 7, 14, 30].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => {
                        setStayMode("daily");
                        setDurationUnits(d);
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                        stayMode === "daily" && durationUnits === d
                          ? "bg-[#344541] text-[#f5f2ef]"
                          : "bg-[#faf7f2] text-[#282727]"
                      }`}
                    >
                      {d} {lang === "ru" ? "дн." : "d"}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setStayMode("forever")}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                      stayMode === "forever"
                        ? "bg-[#344541] text-[#f5f2ef]"
                        : "bg-[#faf7f2] text-[#282727]"
                    }`}
                  >
                    {lang === "ru" ? "Навсегда" : "Forever"}
                  </button>
                </div>
                <div className="flex items-baseline justify-between pt-2 border-t border-[#dfd3c0]">
                  <span className="text-xs text-[#5c554c]">
                    {totalPeople} гостей • {checkIn} →{" "}
                    {stayMode === "forever" ? "3000+" : checkOut}
                  </span>
                  <span className="font-display text-2xl font-bold text-[#344541]">
                    ${finalTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              {submittedRecord ? (
                <div className="rounded-2xl bg-[#344541] text-[#f5f2ef] p-5 space-y-2">
                  <div className="flex items-center gap-2 text-[#10e98e] font-semibold">
                    <CheckCircle2 className="h-5 w-5" />
                    {t.successTitle}
                  </div>
                  <p className="text-xs text-[#ebe3d5]">
                    {lang === "ru"
                      ? "Ваша бронь сохранена в базе MidHotel. По любым вопросам звоните: +998 90 123-45-67."
                      : "Your reservation is saved in MidHotel. For any questions call +998 90 123-45-67."}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder={t.guestName}
                    className="w-full rounded-xl bg-[#f5f2ef] border border-[#dfd3c0] px-4 py-3 text-sm"
                  />
                  <input
                    type="tel"
                    required
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder={t.guestPhone}
                    className="w-full rounded-xl bg-[#f5f2ef] border border-[#dfd3c0] px-4 py-3 text-sm"
                  />
                  <input
                    type="email"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder={t.guestEmail}
                    className="w-full rounded-xl bg-[#f5f2ef] border border-[#dfd3c0] px-4 py-3 text-sm"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-full bg-[#344541] text-[#f5f2ef] py-3.5 text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#282727] transition-colors cursor-pointer"
                  >
                    {submitting ? "..." : t.submitBtn}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
