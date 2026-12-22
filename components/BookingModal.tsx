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

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  selectedRoom: RoomItem;
  onChangeRoom: (room: RoomItem) => void;
  bookings: BookingRecord[];
  onCreateBooking: (
    booking: Omit<BookingRecord, "id" | "createdAt">
  ) => Promise<BookingRecord>;
}

const FOREVER_MULTIPLIER = 365;

export function BookingModal({
  open,
  onClose,
  lang,
  selectedRoom,
  onChangeRoom,
  bookings,
  onCreateBooking,
}: BookingModalProps) {
  const t = TRANSLATIONS[lang].booking;

  const [stayMode, setStayMode] = useState<"hourly" | "daily" | "forever">("daily");
  const [durationUnits, setDurationUnits] = useState<number>(2);
  const [adultsCount, setAdultsCount] = useState<number>(2);
  const [childrenCount, setChildrenCount] = useState<number>(1);
  const [isFirstVisit, setIsFirstVisit] = useState<boolean>(true);

  const [calYear, setCalYear] = useState<number>(2026);
  const [calMonth, setCalMonth] = useState<number>(11);
  const [checkIn, setCheckIn] = useState<string>("2026-12-22");
  const [checkOut, setCheckOut] = useState<string>("2026-12-24");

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
        if (d.iso >= b.checkIn && d.iso <= b.checkOut) set.add(d.iso);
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
    const diff = Math.max(
      1,
      Math.round(
        (new Date(iso).getTime() - new Date(checkIn).getTime()) /
          (1000 * 60 * 60 * 24)
      )
    );
    if (stayMode === "daily") setDurationUnits(diff);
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
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#1c1813]/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-3xl bg-[#faf7f0] border border-[#d4af37]/50 p-5 sm:p-8 shadow-2xl my-auto max-h-[92vh] overflow-y-auto space-y-6"
          >
            <div className="flex items-center justify-between border-b border-[#e6dac2] pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a8842a]">
                  MidHotel Reservation • Calendar to 3000
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1c1813]">
                  {t.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmittedRecord(null);
                  onClose();
                }}
                className="h-9 w-9 rounded-full bg-[#f2ead9] flex items-center justify-center hover:bg-[#e6dac2] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left: Room + Calendar + Controls */}
              <div className="lg:col-span-7 space-y-4">
                <select
                  value={selectedRoom.id}
                  onChange={(e) => {
                    const found = ROOMS_DATA.find((r) => r.id === e.target.value);
                    if (found) onChangeRoom(found);
                  }}
                  className="w-full rounded-2xl bg-[#f2ead9] border border-[#d4af37]/40 px-4 py-3 text-sm font-semibold text-[#1c1813]"
                >
                  {ROOMS_DATA.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name[lang]} — до {r.maxGuests} чел. (${r.adultDailyRate}/сут)
                    </option>
                  ))}
                </select>

                {/* Calendar up to 3000 */}
                <div className="rounded-2xl bg-[#f2ead9]/60 border border-[#d4af37]/30 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold flex items-center gap-1.5 text-[#1c1813]">
                      <CalendarIcon className="h-4 w-4 text-[#a8842a]" />
                      {t.calendarTitle}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          if (calMonth === 0) {
                            setCalMonth(11);
                            setCalYear((y) => Math.max(2026, y - 1));
                          } else setCalMonth((m) => m - 1);
                        }}
                        className="h-7 w-7 rounded-full bg-[#faf7f0] flex items-center justify-center cursor-pointer"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                      </button>
                      <select
                        value={calMonth}
                        onChange={(e) => setCalMonth(Number(e.target.value))}
                        className="rounded-full bg-[#faf7f0] px-2.5 py-1 text-xs font-semibold"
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
                          const v = Number(e.target.value);
                          if (v >= 2026 && v <= 3000) setCalYear(v);
                        }}
                        className="w-16 rounded-full bg-[#faf7f0] px-2 py-1 text-xs font-semibold text-center"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (calMonth === 11) {
                            setCalMonth(0);
                            setCalYear((y) => Math.min(3000, y + 1));
                          } else setCalMonth((m) => m + 1);
                        }}
                        className="h-7 w-7 rounded-full bg-[#faf7f0] flex items-center justify-center cursor-pointer"
                      >
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-7 gap-1.5">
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
                          className={`rounded-lg py-1.5 text-center border text-xs font-semibold cursor-pointer transition-all ${
                            isSelected
                              ? "bg-[#1c1813] text-[#e8cd79] border-[#d4af37]"
                              : isBusy
                              ? "bg-[#e6dac2] text-[#5c554c] border-[#a8842a]"
                              : "bg-[#faf7f0] text-[#1c1813] border-[#e6dac2] hover:border-[#d4af37]"
                          }`}
                        >
                          {d.day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Format + Guests */}
                <div className="grid grid-cols-3 rounded-full bg-[#f2ead9] p-1 gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setStayMode("hourly");
                      setDurationUnits(4);
                    }}
                    className={`py-2 rounded-full text-xs font-semibold cursor-pointer flex items-center justify-center gap-1 ${
                      stayMode === "hourly" ? "bg-[#1c1813] text-[#faf7f0]" : ""
                    }`}
                  >
                    <Clock className="h-3 w-3" /> {t.hourly}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStayMode("daily");
                      setDurationUnits(2);
                    }}
                    className={`py-2 rounded-full text-xs font-semibold cursor-pointer flex items-center justify-center gap-1 ${
                      stayMode === "daily" ? "bg-[#1c1813] text-[#faf7f0]" : ""
                    }`}
                  >
                    <CalendarIcon className="h-3 w-3" /> {t.daily}
                  </button>
                  <button
                    type="button"
                    onClick={() => setStayMode("forever")}
                    className={`py-2 rounded-full text-xs font-semibold cursor-pointer flex items-center justify-center gap-1 ${
                      stayMode === "forever" ? "bg-[#1c1813] text-[#faf7f0]" : ""
                    }`}
                  >
                    <InfinityIcon className="h-3 w-3" /> Навсегда
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center justify-between rounded-2xl bg-[#f2ead9]/60 border border-[#d4af37]/30 p-3">
                    <span className="text-xs font-semibold">{t.adults}</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setAdultsCount((a) => Math.max(1, a - 1))}
                        className="h-7 w-7 rounded-full bg-[#faf7f0] flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="font-bold text-sm">{adultsCount}</span>
                      <button
                        type="button"
                        onClick={() => setAdultsCount((a) => Math.min(6, a + 1))}
                        className="h-7 w-7 rounded-full bg-[#faf7f0] flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-[#f2ead9]/60 border border-[#d4af37]/30 p-3">
                    <span className="text-xs font-semibold">{t.children}</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setChildrenCount((c) => Math.max(0, c - 1))}
                        className="h-7 w-7 rounded-full bg-[#faf7f0] flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="font-bold text-sm">{childrenCount}</span>
                      <button
                        type="button"
                        onClick={() => setChildrenCount((c) => Math.min(6, c + 1))}
                        className="h-7 w-7 rounded-full bg-[#faf7f0] flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                <label className="flex items-center justify-between rounded-2xl bg-[#f2ead9]/60 border border-[#d4af37]/30 p-3 cursor-pointer text-xs font-semibold">
                  <span className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#a8842a]" />
                    {t.firstVisit} (-15%)
                  </span>
                  <input
                    type="checkbox"
                    checked={isFirstVisit}
                    onChange={(e) => setIsFirstVisit(e.target.checked)}
                    className="h-4 w-4 accent-[#1c1813]"
                  />
                </label>
              </div>

              {/* Right: Total & Form */}
              <div className="lg:col-span-5 rounded-3xl bg-[#1c1813] border border-[#d4af37]/50 text-[#faf7f0] p-6 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-[#d4af37]/25 pb-3">
                    <span className="text-xs uppercase tracking-wider text-[#e8cd79]">
                      {t.payingBreakdown}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs">
                      <Users className="h-3.5 w-3.5 text-[#d4af37]" />
                      {adultsCount + childrenCount}
                    </span>
                  </div>
                  <div className="text-xs space-y-1.5 text-[#f2ead9]">
                    <div className="flex justify-between">
                      <span>{t.adultsPaying}:</span>
                      <span>${adultsSubtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t.childrenPaying}:</span>
                      <span>${childrenSubtotal.toFixed(2)}</span>
                    </div>
                    {isFirstVisit && (
                      <div className="flex justify-between text-[#e8cd79]">
                        <span>{t.discountLabel}:</span>
                        <span>-${discountAmount.toFixed(2)}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-baseline justify-between pt-2 border-t border-[#d4af37]/30">
                    <span className="text-sm">{t.finalPrice}</span>
                    <span className="font-display text-3xl font-semibold text-[#e8cd79]">
                      ${finalTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                {submittedRecord ? (
                  <div className="rounded-2xl bg-[#d4af37]/15 border border-[#d4af37]/40 p-4 text-xs space-y-1">
                    <div className="flex items-center gap-2 font-semibold text-[#e8cd79]">
                      <CheckCircle2 className="h-4 w-4" />
                      {t.successTitle}
                    </div>
                    <p className="text-[#f2ead9]">
                      По вопросам звоните: +998 90 123-45-67
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-2.5">
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder={t.guestName}
                      className="w-full rounded-xl bg-[#faf7f0]/10 border border-[#d4af37]/30 px-3.5 py-2.5 text-xs text-[#faf7f0]"
                    />
                    <input
                      type="tel"
                      required
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder={t.guestPhone}
                      className="w-full rounded-xl bg-[#faf7f0]/10 border border-[#d4af37]/30 px-3.5 py-2.5 text-xs text-[#faf7f0]"
                    />
                    <input
                      type="email"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder={t.guestEmail}
                      className="w-full rounded-xl bg-[#faf7f0]/10 border border-[#d4af37]/30 px-3.5 py-2.5 text-xs text-[#faf7f0]"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full rounded-full diamond-gradient text-[#1c1813] py-3 text-xs font-bold uppercase tracking-[0.15em] cursor-pointer"
                    >
                      {submitting ? "..." : t.submitBtn}
                    </button>
                  </form>
                )}

                <div className="text-[11px] text-[#f2ead9]/80 flex items-center gap-1.5 pt-2 border-t border-[#d4af37]/20">
                  <Phone className="h-3.5 w-3.5 text-[#d4af37]" />
                  <span>Бронь / вопросы: +998 90 123-45-67</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
