"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  VolumeX,
  Wifi,
  Sparkles,
  Users,
  ArrowRight,
  ShieldCheck,
  Database,
} from "lucide-react";
import { ROOMS_DATA, type Language, type RoomItem } from "@/lib/data";
import { TRANSLATIONS } from "@/lib/i18n";
import { useBookingsStore } from "@/lib/store";
import { isSupabaseConfigured } from "@/lib/supabase";
import { Navbar } from "@/components/Navbar";
import { EditorialReveal } from "@/components/Reveal";
import { CinematicHeroReel } from "@/components/CinematicHeroReel";
import { RoomsShowcase } from "@/components/RoomsShowcase";
import { BookingModal } from "@/components/BookingModal";
import { ExperienceSections } from "@/components/ExperienceSections";
import { AiConcierge } from "@/components/AiConcierge";

export default function HomePage() {
  const [lang, setLang] = useState<Language>("ru");
  const [selectedRoom, setSelectedRoom] = useState<RoomItem>(ROOMS_DATA[0]);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  const {
    bookings,
    totalGuestsCount,
    totalAdultsCount,
    totalChildrenCount,
    addBooking,
  } = useBookingsStore();

  const t = TRANSLATIONS[lang];

  return (
    <div id="top" className="relative min-h-screen flex flex-col bg-[#faf7f0] text-[#1c1813]">
      {/* Slow-Floating Liquid Gold Silk Background (visible, smooth & readable) */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/images/gold-silk-bg.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover animate-gold-float opacity-45"
        />
        <div className="absolute inset-0 bg-[#faf7f0]/68 backdrop-blur-[1px]" />
      </div>

      <Navbar
        lang={lang}
        setLang={setLang}
        totalGuests={totalGuestsCount}
        onQuickSelectRoom={(room) => setSelectedRoom(room)}
        onQuickBook={addBooking}
        onOpenBookingModal={() => setBookingModalOpen(true)}
      />

      {/* Hero Section — Golden Diamond × Sorrento × Vineyard Cinematic Film Reel */}
      <section className="relative z-10 min-h-[96vh] flex items-end pb-16 sm:pb-24 pt-36 px-4 sm:px-8 overflow-hidden">
        <CinematicHeroReel lang={lang} />

        <div className="relative z-10 mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 rounded-full bg-[#1c1813]/75 backdrop-blur-md border border-[#d4af37]/60 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-[#faf7f0]"
            >
              <span className="h-2 w-2 rounded-full bg-[#d4af37]" />
              {t.hero.badge}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-medium text-[#faf7f0] leading-[1.03] tracking-tight"
            >
              {t.hero.title1}
              <br />
              <span className="italic text-[#e8cd79]">{t.hero.title2}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl text-base sm:text-lg text-[#f2ead9]/95 leading-relaxed"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                type="button"
                onClick={() => setBookingModalOpen(true)}
                className="inline-flex items-center gap-2.5 rounded-full diamond-gradient px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#1c1813] hover:brightness-105 transition-all shadow-lg cursor-pointer"
              >
                {t.hero.ctaPrimary}
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#rooms"
                className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/65 bg-[#1c1813]/55 backdrop-blur-sm px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#faf7f0] hover:bg-[#1c1813]/85 transition-colors"
              >
                {t.hero.ctaSecondary}
              </a>
            </motion.div>
          </div>

          {/* Live Hotel Occupancy & Avatar Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 rounded-3xl bg-[#faf7f0]/94 backdrop-blur-md border border-[#d4af37]/60 p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center gap-3.5">
              <img
                src="/images/midhotel-logo.jpg"
                alt="MidHotel Logo"
                className="h-14 w-14 rounded-2xl object-cover border border-[#d4af37]"
              />
              <div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-[#a8842a] font-semibold">
                  {t.hero.totalGuestsLabel}
                </div>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="font-display text-4xl font-semibold text-[#1c1813]">
                    {totalGuestsCount}
                  </span>
                  <span className="text-xs text-[#5c554c]">
                    ({totalAdultsCount} взр / {totalChildrenCount} дет)
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#e6dac2] text-center">
              <div className="rounded-xl bg-[#f2ead9]/90 p-2.5">
                <VolumeX className="h-4 w-4 mx-auto text-[#a8842a] mb-1" />
                <div className="text-[10px] font-semibold text-[#1c1813]">
                  {t.hero.soundproofStat}
                </div>
              </div>
              <div className="rounded-xl bg-[#f2ead9]/90 p-2.5">
                <Wifi className="h-4 w-4 mx-auto text-[#a8842a] mb-1" />
                <div className="text-[10px] font-semibold text-[#1c1813]">
                  {t.hero.wifiStat}
                </div>
              </div>
              <div className="rounded-xl bg-[#f2ead9]/90 p-2.5">
                <Sparkles className="h-4 w-4 mx-auto text-[#a8842a] mb-1" />
                <div className="text-[10px] font-semibold text-[#1c1813]">
                  {t.hero.discountStat}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Continuous Golden Diamond Marquee */}
      <div className="relative z-10 bg-[#1c1813] text-[#faf7f0] py-4 overflow-hidden border-y border-[#d4af37]/50">
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
          {[...t.marquee, ...t.marquee].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.22em]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#d4af37]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* About & Asymmetric Vineyard-Style Estate Mosaic */}
      <section id="about" className="relative z-10 py-24 sm:py-32 px-4 sm:px-8 bg-transparent">
        <div className="mx-auto max-w-7xl space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <EditorialReveal className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0b406f]">
                {t.about.eyebrow}
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#222325] leading-[1.06]">
                {t.about.title}
              </h2>
              <p className="text-base sm:text-lg text-[#4a443c] leading-relaxed">
                {t.about.p1}
              </p>
              <p className="text-base text-[#4a443c] leading-relaxed">
                {t.about.p2}
              </p>
            </EditorialReveal>

            <div className="lg:col-span-6 space-y-4">
              <EditorialReveal>
                <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#273b33] mb-4">
                  {t.about.promisesTitle}
                </h3>
              </EditorialReveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {t.about.promises.map((promise, idx) => (
                  <EditorialReveal
                    key={promise.title}
                    delay={idx * 0.07}
                    className="rounded-3xl bg-[#faf7f0]/92 backdrop-blur-sm border border-[#d4af37]/40 p-6 hover:border-[#d4af37] transition-colors"
                  >
                    <div className="font-display text-2xl font-semibold text-[#1c1813] mb-2">
                      {promise.title}
                    </div>
                    <p className="text-sm text-[#5c554c] leading-relaxed">
                      {promise.desc}
                    </p>
                  </EditorialReveal>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <EditorialReveal className="md:col-span-7 relative overflow-hidden rounded-3xl border border-[#d4af37]/40 h-80 sm:h-96 group">
              <img
                src="/images/room-garden-villa.jpg"
                alt="MidHotel Olive Courtyard"
                className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c1813]/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 text-[#faf7f0]">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#e8cd79] block">
                  The Vineyard Inspiration
                </span>
                <span className="font-display text-2xl font-medium">
                  Оливковый сад и приватные виллы
                </span>
              </div>
            </EditorialReveal>

            <EditorialReveal
              delay={0.12}
              className="md:col-span-5 relative overflow-hidden rounded-3xl border border-[#d4af37]/40 h-80 sm:h-96 group"
            >
              <img
                src="/images/room-courtyard.jpg"
                alt="Sorrento Limestone Suite"
                className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c1813]/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 text-[#faf7f0]">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#e8cd79] block">
                  Hotel du Tasso Inspiration
                </span>
                <span className="font-display text-2xl font-medium">
                  Арочная архитектура и тишина
                </span>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* Multi-Angle 3D Rooms Showcase (8 Distinct Rooms with Guest Capacity Badges) */}
      <div className="relative z-10">
        <RoomsShowcase
          lang={lang}
          selectedRoomId={selectedRoom.id}
          onSelectRoom={(room) => {
            setSelectedRoom(room);
            setBookingModalOpen(true);
          }}
        />
      </div>

      {/* Library, Terrace, Nearby Restaurants/Karaoke/Spa, Location & Managers */}
      <div className="relative z-10">
        <ExperienceSections lang={lang} />
      </div>

      {/* Editorial Footer */}
      <footer className="relative z-10 bg-[#1c1813] text-[#f2ead9] py-14 px-4 sm:px-8 border-t border-[#d4af37]/40">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <img
              src="/images/midhotel-logo.jpg"
              alt="MidHotel Avatar"
              className="h-14 w-14 rounded-2xl object-cover border border-[#d4af37]"
            />
            <div>
              <div className="font-display text-2xl font-semibold text-[#faf7f0]">
                MidHotel
              </div>
              <div className="text-xs text-[#e8cd79]/85">
                Golden Diamond Luxury × Sorrento & Vineyard • Soundproof Rooms • 1 Gbps Wi-Fi
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#faf7f0]/10 px-3.5 py-1.5">
              <Database className="h-3.5 w-3.5 text-[#d4af37]" />
              {isSupabaseConfigured ? "Supabase Live" : "Supabase"}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#faf7f0]/10 px-3.5 py-1.5">
              <Users className="h-3.5 w-3.5 text-[#d4af37]" />
              {totalGuestsCount} Guests
            </span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-full diamond-gradient px-4 py-2 font-bold text-[#1c1813] hover:brightness-105 transition-all"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {t.nav.admin}
            </Link>
          </div>
        </div>
      </footer>

      {/* Booking & Calendar Modal (Replaces the heavy Photo 3 inline panel) */}
      <BookingModal
        open={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        lang={lang}
        selectedRoom={selectedRoom}
        onChangeRoom={setSelectedRoom}
        bookings={bookings}
        onCreateBooking={addBooking}
      />

      {/* Floating AI Concierge */}
      <AiConcierge lang={lang} />
    </div>
  );
}
