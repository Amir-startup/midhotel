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
import { EditorialReveal, ParallaxHeroMedia } from "@/components/Reveal";
import { RoomsShowcase } from "@/components/RoomsShowcase";
import { BookingCalculator } from "@/components/BookingCalculator";
import { ExperienceSections } from "@/components/ExperienceSections";
import { AiConcierge } from "@/components/AiConcierge";

export default function HomePage() {
  const [lang, setLang] = useState<Language>("ru");
  const [selectedRoom, setSelectedRoom] = useState<RoomItem>(ROOMS_DATA[0]);

  const {
    bookings,
    totalGuestsCount,
    totalAdultsCount,
    totalChildrenCount,
    addBooking,
  } = useBookingsStore();

  const t = TRANSLATIONS[lang];

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#f5f2ef] text-[#282727]">
      <Navbar lang={lang} setLang={setLang} totalGuests={totalGuestsCount} />

      {/* Hero Section — Editorial Parallax inspired by thepopuphotel.com */}
      <section className="relative min-h-[96vh] flex items-end pb-16 sm:pb-24 pt-32 px-4 sm:px-8 overflow-hidden">
        <div className="absolute inset-0">
          <ParallaxHeroMedia
            src="/images/hero-hotel.jpg"
            alt="MidHotel Warm Beige Travertine Facade"
            className="h-full w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#282727]/88 via-[#282727]/42 to-[#282727]/25" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 rounded-full bg-[#f5f2ef]/15 backdrop-blur-md border border-[#f5f2ef]/25 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-[#f5f2ef]"
            >
              <span className="h-2 w-2 rounded-full bg-[#10e98e]" />
              {t.hero.badge}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-medium text-[#f5f2ef] leading-[1.03] tracking-tight"
            >
              {t.hero.title1}
              <br />
              <span className="italic text-[#ebe3d5]">{t.hero.title2}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl text-base sm:text-lg text-[#ebe3d5]/92 leading-relaxed"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#booking"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#f5f2ef] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#282727] hover:bg-[#10e98e] transition-colors shadow-lg"
              >
                {t.hero.ctaPrimary}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#rooms"
                className="inline-flex items-center gap-2 rounded-full border border-[#f5f2ef]/45 bg-[#282727]/35 backdrop-blur-sm px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#f5f2ef] hover:bg-[#f5f2ef]/15 transition-colors"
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
            className="lg:col-span-4 rounded-3xl bg-[#f5f2ef]/92 backdrop-blur-md border border-[#dfd3c0] p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center gap-3.5">
              <img
                src="/images/midhotel-logo.jpg"
                alt="MidHotel Logo"
                className="h-14 w-14 rounded-2xl object-cover border border-[#b89b72]/50"
              />
              <div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-[#7a6b58]">
                  {t.hero.totalGuestsLabel}
                </div>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="font-display text-4xl font-semibold text-[#344541]">
                    {totalGuestsCount}
                  </span>
                  <span className="text-xs text-[#5c554c]">
                    ({totalAdultsCount} взр / {totalChildrenCount} дет)
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#dfd3c0] text-center">
              <div className="rounded-xl bg-[#ebe3d5]/80 p-2.5">
                <VolumeX className="h-4 w-4 mx-auto text-[#344541] mb-1" />
                <div className="text-[10px] font-semibold text-[#282727]">
                  {t.hero.soundproofStat}
                </div>
              </div>
              <div className="rounded-xl bg-[#ebe3d5]/80 p-2.5">
                <Wifi className="h-4 w-4 mx-auto text-[#344541] mb-1" />
                <div className="text-[10px] font-semibold text-[#282727]">
                  {t.hero.wifiStat}
                </div>
              </div>
              <div className="rounded-xl bg-[#ebe3d5]/80 p-2.5">
                <Sparkles className="h-4 w-4 mx-auto text-[#344541] mb-1" />
                <div className="text-[10px] font-semibold text-[#282727]">
                  {t.hero.discountStat}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Infinite Editorial Marquee */}
      <div className="bg-[#344541] text-[#ebe3d5] py-4 overflow-hidden border-y border-[#282727]/20">
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
          {[...t.marquee, ...t.marquee].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.22em]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#10e98e]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* About & Promises Section */}
      <section id="about" className="py-24 sm:py-32 px-4 sm:px-8 bg-[#f5f2ef]">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <EditorialReveal className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#344541]">
              {t.about.eyebrow}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#282727] leading-[1.06]">
              {t.about.title}
            </h2>
            <p className="text-base sm:text-lg text-[#5c554c] leading-relaxed">
              {t.about.p1}
            </p>
            <p className="text-base text-[#5c554c] leading-relaxed">
              {t.about.p2}
            </p>
          </EditorialReveal>

          <div className="lg:col-span-6 space-y-4">
            <EditorialReveal>
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6b58] mb-4">
                {t.about.promisesTitle}
              </h3>
            </EditorialReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.about.promises.map((promise, idx) => (
                <EditorialReveal
                  key={promise.title}
                  delay={idx * 0.07}
                  className="rounded-3xl bg-[#faf7f2] border border-[#dfd3c0] p-6 hover:border-[#b89b72] transition-colors"
                >
                  <div className="font-display text-2xl font-semibold text-[#282727] mb-2">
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
      </section>

      {/* Multi-Angle Rooms Showcase */}
      <RoomsShowcase
        lang={lang}
        selectedRoomId={selectedRoom.id}
        onSelectRoom={(room) => setSelectedRoom(room)}
      />

      {/* Interactive Calendar + Instant Price & Guest Calculator */}
      <BookingCalculator
        lang={lang}
        selectedRoom={selectedRoom}
        onChangeRoom={setSelectedRoom}
        bookings={bookings}
        onCreateBooking={addBooking}
      />

      {/* Library, Terrace, Nearby Restaurants/Karaoke, Location & Managers */}
      <ExperienceSections lang={lang} />

      {/* Editorial Footer */}
      <footer className="bg-[#282727] text-[#ebe3d5] py-14 px-4 sm:px-8">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <img
              src="/images/midhotel-logo.jpg"
              alt="MidHotel Avatar"
              className="h-14 w-14 rounded-2xl object-cover border border-[#b89b72]/50"
            />
            <div>
              <div className="font-display text-2xl font-semibold text-[#f5f2ef]">
                MidHotel
              </div>
              <div className="text-xs text-[#ebe3d5]/70">
                Warm Beige Sanctuary • Soundproof Rooms • Free 1 Gbps Wi-Fi
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f2ef]/10 px-3.5 py-1.5">
              <Database className="h-3.5 w-3.5 text-[#10e98e]" />
              {isSupabaseConfigured ? "Supabase Connected" : "Supabase Ready (Local Demo Mode)"}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f2ef]/10 px-3.5 py-1.5">
              <Users className="h-3.5 w-3.5 text-[#10e98e]" />
              {totalGuestsCount} Guests
            </span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#344541] px-4 py-2 font-semibold text-[#f5f2ef] hover:bg-[#10e98e] hover:text-[#282727] transition-colors"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {t.nav.admin}
            </Link>
          </div>
        </div>
      </footer>

      {/* Floating AI Concierge */}
      <AiConcierge lang={lang} />
    </div>
  );
}
