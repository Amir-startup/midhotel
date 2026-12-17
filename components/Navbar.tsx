"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ShieldCheck, Users } from "lucide-react";
import type { Language } from "@/lib/data";
import { TRANSLATIONS } from "@/lib/i18n";

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  totalGuests: number;
}

export function Navbar({ lang, setLang, totalGuests }: NavbarProps) {
  const t = TRANSLATIONS[lang].nav;
  const langs: Language[] = ["ru", "en", "uz"];

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-8 pt-4">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-7xl rounded-full border border-[#dfd3c0]/80 bg-[#f5f2ef]/85 backdrop-blur-md px-4 sm:px-6 py-2.5 shadow-[0_10px_35px_-15px_rgba(40,39,39,0.18)] flex items-center justify-between gap-4"
      >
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
              Quiet Luxury
            </span>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-6 text-xs font-medium uppercase tracking-[0.14em] text-[#4d4740]">
          <a href="#about" className="hover:text-[#344541] transition-colors">
            {t.about}
          </a>
          <a href="#rooms" className="hover:text-[#344541] transition-colors">
            {t.rooms}
          </a>
          <a href="#booking" className="hover:text-[#344541] transition-colors">
            {t.booking}
          </a>
          <a href="#library" className="hover:text-[#344541] transition-colors">
            {t.library}
          </a>
          <a href="#terrace" className="hover:text-[#344541] transition-colors">
            {t.terrace}
          </a>
          <a href="#nearby" className="hover:text-[#344541] transition-colors">
            {t.nearby}
          </a>
          <a href="#team" className="hover:text-[#344541] transition-colors">
            {t.team}
          </a>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Live total guests indicator */}
          <div
            title={TRANSLATIONS[lang].hero.totalGuestsLabel}
            className="hidden sm:flex items-center gap-1.5 rounded-full bg-[#ebe3d5] px-3 py-1.5 text-xs font-semibold text-[#344541]"
          >
            <span className="h-2 w-2 rounded-full bg-[#10e98e] animate-pulse" />
            <Users className="h-3.5 w-3.5" />
            <span>{totalGuests}</span>
          </div>

          {/* 3-Language Switcher */}
          <div className="flex items-center rounded-full bg-[#ebe3d5] p-0.5">
            {langs.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setLang(item)}
                className={`relative px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-full transition-colors cursor-pointer ${
                  lang === item ? "text-[#f5f2ef]" : "text-[#5a534a] hover:text-[#282727]"
                }`}
              >
                {lang === item && (
                  <motion.span
                    layoutId="lang-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#344541]"
                  />
                )}
                <span className="relative z-10">{item}</span>
              </button>
            ))}
          </div>

          <Link
            href="/admin"
            className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-[#344541]/30 px-3.5 py-1.5 text-xs font-semibold text-[#344541] hover:bg-[#344541] hover:text-[#f5f2ef] transition-colors"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            {t.admin}
          </Link>

          <a
            href="#booking"
            className="rounded-full bg-[#344541] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#f5f2ef] hover:bg-[#282727] transition-all hover:shadow-md"
          >
            {t.bookNow}
          </a>
        </div>
      </motion.nav>
    </header>
  );
}
