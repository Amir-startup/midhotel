"use client";

import { useState } from "react";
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
} from "lucide-react";
import { NEARBY_PLACES, type Language } from "@/lib/data";
import { TRANSLATIONS } from "@/lib/i18n";

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  totalGuests: number;
}

export function Navbar({ lang, setLang, totalGuests }: NavbarProps) {
  const t = TRANSLATIONS[lang].nav;
  const langs: Language[] = ["ru", "en", "uz"];
  const [menuOpen, setMenuOpen] = useState(false);
  const [nearbyHover, setNearbyHover] = useState(false);

  const menuLinks = [
    { href: "#about", label: t.about },
    { href: "#rooms", label: t.rooms },
    { href: "#booking", label: t.booking },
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
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-8 pt-4">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-7xl rounded-full border border-[#dcb47a]/45 bg-[#f7f3ec]/90 backdrop-blur-md px-4 sm:px-6 py-2.5 shadow-[0_10px_35px_-15px_rgba(11,64,111,0.22)] flex items-center justify-between gap-4 relative"
      >
        {/* Brand */}
        <a href="#top" className="flex items-center gap-3 group shrink-0">
          <div className="relative h-10 w-10 overflow-hidden rounded-full border border-[#b89b72]/60 shadow-sm">
            <img
              src="/images/midhotel-logo.jpg"
              alt="MidHotel Avatar"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          <div className="leading-none">
            <span className="font-display text-xl font-semibold tracking-tight text-[#282727] block">
              MidHotel
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#7a6b58]">
              3D Sanctuary
            </span>
          </div>
        </a>

        {/* Clean Single-Word Core Links + Hover Preview on "Рядом" */}
        <div className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#4d4740]">
          <a href="#rooms" className="hover:text-[#344541] transition-colors whitespace-nowrap">
            {t.rooms}
          </a>

          <div
            className="relative py-2"
            onMouseEnter={() => setNearbyHover(true)}
            onMouseLeave={() => setNearbyHover(false)}
          >
            <a
              href="#nearby"
              className="inline-flex items-center gap-1.5 hover:text-[#344541] transition-colors whitespace-nowrap"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#10e98e]" />
              {t.nearby}
            </a>

            {/* Interactive Hover Photo Preview with Floating Icons */}
            <AnimatePresence>
              {nearbyHover && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[540px] rounded-3xl border border-[#dfd3c0] bg-[#faf7f2]/98 backdrop-blur-xl p-5 shadow-[0_30px_70px_-20px_rgba(40,39,39,0.35)] z-50"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#344541]">
                      {lang === "ru"
                        ? "Всё рядом в 2–5 минутах"
                        : lang === "uz"
                        ? "Hammasi 2–5 daqiqa masofada"
                        : "Everything 2–5 min away"}
                    </span>
                    <span className="text-[10px] text-[#7a6b58]">
                      MidHotel Quarter
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {NEARBY_PLACES.map((place, idx) => {
                      const Icon = getCategoryIcon(place.category);
                      return (
                        <a
                          key={place.id}
                          href="#nearby"
                          onClick={() => setNearbyHover(false)}
                          className="group/item relative overflow-hidden rounded-2xl border border-[#dfd3c0] bg-[#ebe3d5] h-28 flex items-end p-3"
                        >
                          <img
                            src={place.imageUrl}
                            alt={place.name}
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover/item:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#282727]/85 via-[#282727]/30 to-transparent" />
                          <motion.div
                            animate={{ y: [0, -4, 0] }}
                            transition={{
                              duration: 2.8,
                              repeat: Infinity,
                              delay: idx * 0.3,
                              ease: "easeInOut",
                            }}
                            className="absolute top-2.5 right-2.5 h-7 w-7 rounded-full bg-[#f5f2ef]/90 text-[#344541] flex items-center justify-center shadow"
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </motion.div>
                          <div className="relative z-10 text-left">
                            <div className="text-xs font-semibold text-[#f5f2ef] leading-tight">
                              {place.name}
                            </div>
                            <div className="text-[10px] text-[#10e98e] font-medium mt-0.5">
                              {place.walkMinutes} min
                            </div>
                          </div>
                        </a>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a href="#booking" className="hover:text-[#344541] transition-colors whitespace-nowrap">
            {t.bookNow}
          </a>
        </div>

        {/* Right Corner: Live Guests + 3-Line Burger Menu Button */}
        <div className="flex items-center gap-2.5">
          <div
            title={TRANSLATIONS[lang].hero.totalGuestsLabel}
            className="flex items-center gap-1.5 rounded-full bg-[#ebe3d5] px-3 py-1.5 text-xs font-semibold text-[#344541]"
          >
            <span className="h-2 w-2 rounded-full bg-[#10e98e] animate-pulse" />
            <Users className="h-3.5 w-3.5" />
            <span>{totalGuests}</span>
          </div>

          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMenuOpen((o) => !o)}
            className="h-10 w-10 rounded-full bg-[#0b406f] text-[#f7f3ec] flex flex-col items-center justify-center gap-1.5 hover:bg-[#273b33] transition-colors cursor-pointer shrink-0"
          >
            {menuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <>
                <span className="block w-4 h-[1.5px] bg-[#f5f2ef] rounded-full" />
                <span className="block w-4 h-[1.5px] bg-[#f5f2ef] rounded-full" />
                <span className="block w-4 h-[1.5px] bg-[#f5f2ef] rounded-full" />
              </>
            )}
          </button>
        </div>
      </motion.nav>

      {/* Right-Corner Unified Burger Panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-7xl flex justify-end mt-3"
          >
            <div className="w-full sm:w-80 rounded-3xl border border-[#dfd3c0] bg-[#faf7f2]/98 backdrop-blur-xl p-6 shadow-[0_30px_70px_-20px_rgba(40,39,39,0.38)] space-y-5">
              {/* Language Switcher inside Burger */}
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7a6b58]">
                  Language
                </span>
                <div className="flex items-center rounded-full bg-[#ebe3d5] p-0.5">
                  {langs.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setLang(item)}
                      className={`relative px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-full transition-colors cursor-pointer ${
                        lang === item ? "text-[#f5f2ef]" : "text-[#5a534a]"
                      }`}
                    >
                      {lang === item && (
                        <span className="absolute inset-0 rounded-full bg-[#344541]" />
                      )}
                      <span className="relative z-10">{item}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Navigation Links */}
              <div className="space-y-1 border-y border-[#e4dacb] py-3">
                {menuLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-[#282727] hover:bg-[#ebe3d5] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#7a6b58]" />
                  </a>
                ))}
              </div>

              {/* Admin Portal + Direct Phone */}
              <div className="space-y-2.5">
                <Link
                  href="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#344541]/30 px-4 py-2.5 text-xs font-semibold text-[#344541] hover:bg-[#344541] hover:text-[#f5f2ef] transition-colors"
                >
                  <ShieldCheck className="h-4 w-4" />
                  {t.admin}
                </Link>
                <a
                  href="#booking"
                  onClick={() => setMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center rounded-full bg-[#344541] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f5f2ef] hover:bg-[#282727] transition-colors"
                >
                  {t.bookNow}
                </a>
                <a
                  href="tel:+998901234567"
                  className="flex items-center justify-center gap-1.5 text-xs text-[#5c554c] hover:text-[#282727] pt-1"
                >
                  <Phone className="h-3.5 w-3.5 text-[#344541]" />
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
