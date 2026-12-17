"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar as CalendarIcon,
  Clock,
  Users,
  Sparkles,
  CheckCircle2,
  Phone,
  Minus,
  Plus,
} from "lucide-react";
import {
  FIRST_VISIT_DISCOUNT_PERCENT,
  MANAGERS_DATA,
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

const CALENDAR_DAYS = Array.from({ length: 21 }, (_, idx) => {
  const dayNum = 17 + idx;
  if (dayNum <= 31) {
    return {
      iso: `2026-12-${String(dayNum).padStart(2, "0")}`,
      label: String(dayNum),
      month: "DEC",
    };
  }
  const janDay = dayNum - 31;
  return {
    iso: `2027-01-${String(janDay).padStart(2, "0")}`,
    label: String(janDay),
    month: "JAN",
  };
});

export function BookingCalculator({
  lang,
  selectedRoom,
  onChangeRoom,
  bookings,
  onCreateBooking,
}: BookingCalculatorProps) {
  const t = TRANSLATIONS[lang].booking;

  const [stayMode, setStayMode] = useState<"hourly" | "daily">("daily");
  const [durationUnits, setDurationUnits] = useState<number>(2);
  const [adultsCount, setAdultsCount] = useState<number>(2);
  const [childrenCount, setChildrenCount] = useState<number>(1);
  const [isFirstVisit, setIsFirstVisit] = useState<boolean>(true);
  const [checkIn, setCheckIn] = useState<string>("2026-12-19");
  const [checkOut, setCheckOut] = useState<string>("2026-12-21");
  const [guestName, setGuestName] = useState<string>("");
  const [guestPhone, setGuestPhone] = useState<string>("");
  const [guestEmail, setGuestEmail] = useState<string>("");
  const [registrarId, setRegistrarId] = useState<string>(MANAGERS_DATA[0].id);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submittedRecord, setSubmittedRecord] = useState<BookingRecord | null>(null);

  const selectedRegistrar =
    MANAGERS_DATA.find((m) => m.id === registrarId) ?? MANAGERS_DATA[0];

  const busyDates = useMemo(() => {
    const set = new Set<string>();
    for (const b of bookings) {
      if (b.status === "cancelled") continue;
      if (b.roomId !== selectedRoom.id) continue;
      for (const d of CALENDAR_DAYS) {
        if (d.iso >= b.checkIn && d.iso <= b.checkOut) {
          set.add(d.iso);
        }
      }
    }
    return set;
  }, [bookings, selectedRoom.id]);

  const adultRate =
    stayMode === "hourly"
      ? selectedRoom.adultHourlyRate
      : selectedRoom.adultDailyRate;
  const childRate =
    stayMode === "hourly"
      ? selectedRoom.childHourlyRate
      : selectedRoom.childDailyRate;

  const adultsSubtotal = adultsCount * adultRate * durationUnits;
  const childrenSubtotal = childrenCount * childRate * durationUnits;
  const baseTotal = adultsSubtotal + childrenSubtotal;
  const discountAmount = isFirstVisit
    ? (baseTotal * FIRST_VISIT_DISCOUNT_PERCENT) / 100
    : 0;
  const finalTotal = Math.max(0, Number((baseTotal - discountAmount).toFixed(2)));
  const totalPeople = adultsCount + childrenCount;

  const handleDateClick = (iso: string) => {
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
        checkOut,
        stayMode,
        durationUnits,
        adultsCount,
        childrenCount,
        isFirstVisit,
        discountPercent: isFirstVisit ? FIRST_VISIT_DISCOUNT_PERCENT : 0,
        baseTotal,
        finalTotal,
        status: "confirmed",
        registrarName: selectedRegistrar.name,
        registrarPhone: selectedRegistrar.phone,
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
    <section id="booking" className="py-24 sm:py-32 px-4 sm:px-8 bg-[#f5f2ef]">
      <div className="mx-auto max-w-7xl">
        <EditorialReveal className="max-w-3xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#344541] mb-3">
            {t.eyebrow}
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#282727] leading-[1.08] mb-5">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-[#5c554c] leading-relaxed">
            {t.subtitle}
          </p>
        </EditorialReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Calendar + Room + People + Mode */}
          <div className="lg:col-span-7 space-y-6">
            {/* Room Selector */}
            <div className="rounded-3xl bg-[#faf7f2] border border-[#dfd3c0] p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ROOMS_DATA.map((room) => {
                  const active = room.id === selectedRoom.id;
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => onChangeRoom(room)}
                      className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                        active
                          ? "bg-[#344541] text-[#f5f2ef] border-[#344541] shadow-md"
                          : "bg-[#f5f2ef] text-[#282727] border-[#dfd3c0] hover:border-[#b89b72]"
                      }`}
                    >
                      <div className="font-display text-lg font-semibold leading-snug">
                        {room.name[lang]}
                      </div>
                      <div
                        className={`text-xs mt-1 ${
                          active ? "text-[#ebe3d5]" : "text-[#6b6257]"
                        }`}
                      >
                        -${room.soundproofDb} dB • ${room.adultDailyRate}/day • $
                        {room.adultHourlyRate}/hr
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Availability Calendar */}
            <div className="rounded-3xl bg-[#faf7f2] border border-[#dfd3c0] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-2.5">
                  <CalendarIcon className="h-5 w-5 text-[#344541]" />
                  <h3 className="font-display text-2xl font-semibold text-[#282727]">
                    {t.calendarTitle}
                  </h3>
                </div>
                <div className="flex items-center gap-4 text-xs text-[#5c554c]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ebe3d5] border border-[#b89b72]" />
                    {t.available}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#b89b72]" />
                    {t.busy}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#344541]" />
                    {t.selected}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-2">
                {CALENDAR_DAYS.map((day) => {
                  const isBusy = busyDates.has(day.iso);
                  const isSelected = day.iso >= checkIn && day.iso <= checkOut;
                  return (
                    <button
                      key={day.iso}
                      type="button"
                      onClick={() => handleDateClick(day.iso)}
                      className={`relative rounded-xl py-2.5 px-1 text-center border transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#344541] text-[#f5f2ef] border-[#344541] shadow-sm"
                          : isBusy
                          ? "bg-[#ebe3d5] text-[#5c554c] border-[#b89b72]"
                          : "bg-[#f5f2ef] text-[#282727] border-[#e4dacb] hover:border-[#344541]"
                      }`}
                    >
                      <span className="block text-[9px] uppercase tracking-wider opacity-70">
                        {day.month}
                      </span>
                      <span className="text-sm font-semibold">{day.label}</span>
                      {isBusy && (
                        <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#b89b72]" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap gap-4 text-xs text-[#5c554c]">
                <span>
                  {t.checkIn}: <strong className="text-[#282727]">{checkIn}</strong>
                </span>
                <span>
                  {t.checkOut}: <strong className="text-[#282727]">{checkOut}</strong>
                </span>
              </div>
            </div>

            {/* Stay Format & Guest Counters */}
            <div className="rounded-3xl bg-[#faf7f2] border border-[#dfd3c0] p-6 space-y-6">
              {/* Hourly vs Daily + Duration */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#6b6257] mb-2">
                    {t.stayMode}
                  </label>
                  <div className="inline-flex rounded-full bg-[#ebe3d5] p-1 w-full">
                    <button
                      type="button"
                      onClick={() => {
                        setStayMode("hourly");
                        setDurationUnits(4);
                      }}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        stayMode === "hourly"
                          ? "bg-[#344541] text-[#f5f2ef]"
                          : "text-[#5c554c]"
                      }`}
                    >
                      <Clock className="h-3.5 w-3.5" />
                      {t.hourly}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStayMode("daily");
                        setDurationUnits(2);
                      }}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        stayMode === "daily"
                          ? "bg-[#344541] text-[#f5f2ef]"
                          : "text-[#5c554c]"
                      }`}
                    >
                      <CalendarIcon className="h-3.5 w-3.5" />
                      {t.daily}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#6b6257] mb-2">
                    {stayMode === "hourly" ? t.hoursLabel : t.daysLabel}
                  </label>
                  <div className="flex items-center justify-between rounded-full border border-[#dfd3c0] bg-[#f5f2ef] px-3 py-1.5">
                    <button
                      type="button"
                      onClick={() => setDurationUnits((d) => Math.max(1, d - 1))}
                      className="h-8 w-8 rounded-full bg-[#ebe3d5] flex items-center justify-center hover:bg-[#dfd3c0] cursor-pointer"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="font-semibold text-base text-[#282727]">
                      {durationUnits}
                    </span>
                    <button
                      type="button"
                      onClick={() => setDurationUnits((d) => Math.min(30, d + 1))}
                      className="h-8 w-8 rounded-full bg-[#ebe3d5] flex items-center justify-center hover:bg-[#dfd3c0] cursor-pointer"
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

              {/* First-visit discount toggle */}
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

          {/* Right Column: Instant Breakdown & Booking Submission */}
          <div className="lg:col-span-5">
            <motion.form
              onSubmit={handleSubmit}
              className="sticky top-24 rounded-3xl bg-[#344541] text-[#f5f2ef] p-6 sm:p-8 shadow-[0_25px_60px_-25px_rgba(40,39,39,0.45)] space-y-6"
            >
              <div className="flex items-center justify-between border-b border-[#f5f2ef]/15 pb-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#ebe3d5]/80">
                    {t.payingBreakdown}
                  </span>
                  <h3 className="font-display text-2xl font-medium mt-1">
                    {selectedRoom.name[lang]}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-[#f5f2ef]/10 px-3 py-1.5 text-xs font-semibold">
                  <Users className="h-3.5 w-3.5 text-[#10e98e]" />
                  <span>
                    {totalPeople} {t.totalPeople.split(" ")[0]}
                  </span>
                </div>
              </div>

              {/* Live Price Breakdown */}
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-[#ebe3d5]">
                  <span>
                    {t.adultsPaying} ({adultsCount} × ${adultRate} × {durationUnits})
                  </span>
                  <span className="font-semibold text-[#f5f2ef]">
                    ${adultsSubtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-[#ebe3d5]">
                  <span>
                    {t.childrenPaying} ({childrenCount} × ${childRate} × {durationUnits})
                  </span>
                  <span className="font-semibold text-[#f5f2ef]">
                    ${childrenSubtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-[#ebe3d5] pt-2 border-t border-[#f5f2ef]/10">
                  <span>{t.basePrice}</span>
                  <span>${baseTotal.toFixed(2)}</span>
                </div>
                {isFirstVisit && (
                  <div className="flex justify-between text-[#10e98e] font-medium">
                    <span>{t.discountLabel}</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex items-baseline justify-between pt-3 border-t border-[#f5f2ef]/20">
                  <span className="text-base font-medium">{t.finalPrice}</span>
                  <span className="font-display text-4xl font-semibold text-[#f5f2ef]">
                    ${finalTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Guest Details & Registrar */}
              <div className="space-y-3 pt-2">
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder={t.guestName}
                  className="w-full rounded-xl bg-[#f5f2ef]/10 border border-[#f5f2ef]/20 px-4 py-3 text-sm text-[#f5f2ef] placeholder:text-[#ebe3d5]/60 focus:outline-none focus:border-[#10e98e]"
                />
                <input
                  type="tel"
                  required
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder={t.guestPhone}
                  className="w-full rounded-xl bg-[#f5f2ef]/10 border border-[#f5f2ef]/20 px-4 py-3 text-sm text-[#f5f2ef] placeholder:text-[#ebe3d5]/60 focus:outline-none focus:border-[#10e98e]"
                />
                <input
                  type="email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder={t.guestEmail}
                  className="w-full rounded-xl bg-[#f5f2ef]/10 border border-[#f5f2ef]/20 px-4 py-3 text-sm text-[#f5f2ef] placeholder:text-[#ebe3d5]/60 focus:outline-none focus:border-[#10e98e]"
                />

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#ebe3d5]/80 mb-1.5">
                    {t.registrarSelect}
                  </label>
                  <select
                    value={registrarId}
                    onChange={(e) => setRegistrarId(e.target.value)}
                    className="w-full rounded-xl bg-[#282727] border border-[#f5f2ef]/20 px-4 py-3 text-sm text-[#f5f2ef] focus:outline-none focus:border-[#10e98e]"
                  >
                    {MANAGERS_DATA.map((mgr) => (
                      <option key={mgr.id} value={mgr.id}>
                        {mgr.name} ({mgr.phone})
                      </option>
                    ))}
                  </select>
                  <div className="mt-2 flex items-center gap-2 text-xs text-[#ebe3d5]/85">
                    <Phone className="h-3.5 w-3.5 text-[#10e98e]" />
                    <span>{selectedRegistrar.phone}</span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-[#f5f2ef] text-[#282727] py-3.5 px-6 text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#10e98e] hover:text-[#282727] transition-all cursor-pointer disabled:opacity-60"
              >
                {submitting ? "..." : t.submitBtn}
              </button>

              {submittedRecord && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl bg-[#10e98e]/15 border border-[#10e98e]/40 p-4 text-xs space-y-1"
                >
                  <div className="flex items-center gap-2 font-semibold text-[#10e98e]">
                    <CheckCircle2 className="h-4 w-4" />
                    {t.successTitle}
                  </div>
                  <p className="text-[#ebe3d5]">{t.successDesc}</p>
                </motion.div>
              )}
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
