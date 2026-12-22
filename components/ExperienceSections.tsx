"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Search,
  Sparkles,
  MapPin,
  Utensils,
  Mic2,
  Music,
  Waves,
  Phone,
  ExternalLink,
  Check,
} from "lucide-react";
import {
  LIBRARY_BOOKS,
  LOCATION_INFO,
  MANAGERS_DATA,
  NEARBY_PLACES,
  type Language,
} from "@/lib/data";
import { TRANSLATIONS } from "@/lib/i18n";
import { EditorialReveal } from "./Reveal";

export function ExperienceSections({ lang }: { lang: Language }) {
  const tLib = TRANSLATIONS[lang].library;
  const tTer = TRANSLATIONS[lang].terrace;
  const tNear = TRANSLATIONS[lang].nearby;
  const tTeam = TRANSLATIONS[lang].team;

  const [bookQuery, setBookQuery] = useState("");
  const [bookLang, setBookLang] = useState<string>("ALL");

  const filteredBooks = LIBRARY_BOOKS.filter((b) => {
    const matchesLang = bookLang === "ALL" || b.language === bookLang;
    const q = bookQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q);
    return matchesLang && matchesQuery;
  });

  return (
    <>
      {/* Private Book Library */}
      <section id="library" className="py-24 sm:py-32 px-4 sm:px-8 bg-[#f2ead9]/45 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <EditorialReveal className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#dfd3c0] shadow-[0_22px_55px_-25px_rgba(40,39,39,0.28)] group">
              <img
                src="/images/library-lounge.jpg"
                alt="MidHotel Private Library"
                className="h-[420px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute bottom-4 left-4 rounded-full bg-[#344541]/90 backdrop-blur-sm px-4 py-1.5 text-xs font-medium text-[#f5f2ef] inline-flex items-center gap-2">
                <BookOpen className="h-3.5 w-3.5 text-[#10e98e]" />
                24/7 Quiet Reading Lounge
              </div>
            </div>
          </EditorialReveal>

          <EditorialReveal delay={0.1} className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#344541]">
              {tLib.eyebrow}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#282727] leading-[1.08]">
              {tLib.title}
            </h2>
            <p className="text-base text-[#5c554c] leading-relaxed">
              {tLib.subtitle}
            </p>

            {/* Search & Language Filter */}
            <div className="flex flex-wrap gap-3">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="h-4 w-4 text-[#7a6b58] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={bookQuery}
                  onChange={(e) => setBookQuery(e.target.value)}
                  placeholder={tLib.searchPlaceholder}
                  className="w-full rounded-full bg-[#faf7f2] border border-[#dfd3c0] pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-[#344541]"
                />
              </div>
              <div className="flex items-center gap-1 rounded-full bg-[#faf7f2] border border-[#dfd3c0] p-1">
                {["ALL", "RU", "EN", "UZ"].map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setBookLang(l)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      bookLang === l
                        ? "bg-[#344541] text-[#f5f2ef]"
                        : "text-[#5c554c] hover:text-[#282727]"
                    }`}
                  >
                    {l === "ALL" ? tLib.allLanguages : l}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-64 overflow-y-auto pr-1">
              {filteredBooks.map((book) => (
                <div
                  key={book.id}
                  className="rounded-2xl bg-[#faf7f2] border border-[#dfd3c0] p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#282727]">
                      {book.title}
                    </div>
                    <div className="text-xs text-[#6b6257] mt-0.5">{book.author}</div>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[11px]">
                    <span className="rounded-full bg-[#ebe3d5] px-2.5 py-0.5 font-medium text-[#344541]">
                      {book.language} • {tLib.shelf} {book.shelf}
                    </span>
                    <span className="text-[#344541] font-semibold">
                      {tLib.available}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* Rooftop Terrace */}
      <section id="terrace" className="py-24 sm:py-32 px-4 sm:px-8 bg-[#344541] text-[#f5f2ef]">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <EditorialReveal className="lg:col-span-5 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#10e98e]">
              {tTer.eyebrow}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium leading-[1.08]">
              {tTer.title}
            </h2>
            <p className="text-base text-[#ebe3d5]/85 leading-relaxed">
              {tTer.subtitle}
            </p>
            <ul className="space-y-3 pt-2">
              {tTer.features.map((feat) => (
                <li key={feat} className="flex items-center gap-3 text-sm text-[#f5f2ef]">
                  <span className="h-6 w-6 rounded-full bg-[#10e98e]/15 text-[#10e98e] flex items-center justify-center shrink-0">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {feat}
                </li>
              ))}
            </ul>
          </EditorialReveal>

          <EditorialReveal delay={0.1} className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-[#f5f2ef]/15 shadow-2xl group">
              <img
                src="/images/terrace-view.jpg"
                alt="MidHotel Rooftop Terrace"
                className="h-[440px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute top-4 right-4 rounded-full bg-[#282727]/80 backdrop-blur-sm px-4 py-1.5 text-xs font-medium text-[#f5f2ef] inline-flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-[#10e98e]" />
                Golden Hour Lounge
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* Nearby Restaurants, Karaoke, Entertainment + Location Link */}
      <section id="nearby" className="py-24 sm:py-32 px-4 sm:px-8 bg-[#faf7f0]/55 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl">
          <EditorialReveal className="max-w-3xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#344541] mb-3">
              {tNear.eyebrow}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#282727] leading-[1.08] mb-5">
              {tNear.title}
            </h2>
            <p className="text-base sm:text-lg text-[#5c554c] leading-relaxed">
              {tNear.subtitle}
            </p>
          </EditorialReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {NEARBY_PLACES.map((place, idx) => {
              const Icon =
                place.category === "restaurant"
                  ? Utensils
                  : place.category === "karaoke"
                  ? Mic2
                  : place.category === "spa"
                  ? Waves
                  : Music;
              return (
                <motion.div
                  key={place.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className="group rounded-3xl bg-[#faf7f2] border border-[#dfd3c0] overflow-hidden flex flex-col justify-between hover:border-[#b89b72] transition-colors"
                >
                  <div>
                    <div className="relative h-40 overflow-hidden bg-[#ebe3d5]">
                      <img
                        src={place.imageUrl}
                        alt={place.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3 h-9 w-9 rounded-full bg-[#f5f2ef]/90 backdrop-blur-sm flex items-center justify-center text-[#344541] shadow">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="absolute top-3 right-3 rounded-full bg-[#344541]/90 px-3 py-1 text-[11px] font-semibold text-[#f5f2ef]">
                        {tNear.walkMin.replace("{n}", String(place.walkMinutes))}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-2xl font-semibold text-[#282727] mb-2">
                        {place.name}
                      </h3>
                      <p className="text-sm text-[#5c554c] leading-relaxed">
                        {place.description[lang]}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-5 pt-3 border-t border-[#e4dacb] text-xs font-medium text-[#7a6b58]">
                    {place.hours}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Direct Location Card */}
          <EditorialReveal className="rounded-3xl bg-[#ebe3d5] border border-[#dfd3c0] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-2xl bg-[#344541] text-[#f5f2ef] flex items-center justify-center shrink-0">
                <MapPin className="h-6 w-6 text-[#10e98e]" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#344541]">
                  {tNear.locationCardTitle}
                </div>
                <div className="font-display text-2xl font-semibold text-[#282727] mt-1">
                  {LOCATION_INFO.address[lang]}
                </div>
                <div className="text-xs text-[#6b6257] mt-1">
                  {LOCATION_INFO.coordinates}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={LOCATION_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#344541] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#f5f2ef] hover:bg-[#282727] transition-colors"
              >
                {tNear.openGoogleMaps}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={LOCATION_INFO.yandexMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#faf7f2] border border-[#b89b72] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#282727] hover:bg-[#dfd3c0] transition-colors"
              >
                {tNear.openYandexMaps}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* Kind Administration & Registrars */}
      <section id="team" className="py-24 sm:py-32 px-4 sm:px-8 bg-[#f2ead9]/45 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl">
          <EditorialReveal className="max-w-3xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#344541] mb-3">
              {tTeam.eyebrow}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#282727] leading-[1.08] mb-5">
              {tTeam.title}
            </h2>
            <p className="text-base sm:text-lg text-[#5c554c] leading-relaxed">
              {tTeam.subtitle}
            </p>
          </EditorialReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MANAGERS_DATA.map((mgr, idx) => (
              <motion.div
                key={mgr.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="rounded-3xl bg-[#faf7f2] border border-[#dfd3c0] p-7 flex flex-col justify-between shadow-[0_14px_38px_-24px_rgba(40,39,39,0.2)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="rounded-full bg-[#344541] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#f5f2ef]">
                      {mgr.role === "admin" ? "Admin" : "Manager"}
                    </span>
                    <span className="text-xs font-medium text-[#7a6b58]">
                      {mgr.languages}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#282727]">
                    {mgr.name}
                  </h3>
                  <p className="text-xs font-medium text-[#344541] mt-1">
                    {mgr.title[lang]}
                  </p>
                  <p className="text-sm text-[#5c554c] leading-relaxed mt-4">
                    {mgr.bio[lang]}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#e4dacb] space-y-2">
                  <div className="text-[11px] uppercase tracking-wider text-[#7a6b58]">
                    {mgr.shift[lang]}
                  </div>
                  <a
                    href={`tel:${mgr.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#344541] hover:text-[#282727]"
                  >
                    <Phone className="h-4 w-4 text-[#10e98e]" />
                    {mgr.phone}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
