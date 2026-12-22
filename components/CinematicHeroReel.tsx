"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Film } from "lucide-react";
import type { Language } from "@/lib/data";

interface SceneItem {
  url: string;
  chapter: Record<Language, string>;
}

const REEL_SCENES: SceneItem[] = [
  {
    url: "/images/hero-hotel.jpg",
    chapter: {
      ru: "01 • Архитектура травертина",
      en: "01 • Travertine Architecture",
      uz: "01 • Travertin me'morchiligi",
    },
  },
  {
    url: "/images/room-garden-villa.jpg",
    chapter: {
      ru: "02 • Оливковый сад Vineyard",
      en: "02 • Vineyard Olive Courtyard",
      uz: "02 • Zaytun hovlisi",
    },
  },
  {
    url: "/images/room-penthouse.jpg",
    chapter: {
      ru: "03 • Панорама Сорренто",
      en: "03 • Sorrento Sky Penthouse",
      uz: "03 • Sorrento Pentxaus",
    },
  },
  {
    url: "/images/spa-center.jpg",
    chapter: {
      ru: "04 • Термальный спа-салон",
      en: "04 • Thermal Stone Spa",
      uz: "04 • Termal Spa",
    },
  },
  {
    url: "/images/terrace-view.jpg",
    chapter: {
      ru: "05 • Золотой час на террасе",
      en: "05 • Golden-Hour Terrace",
      uz: "05 • Kechki terrasa",
    },
  },
];

export function CinematicHeroReel({ lang }: { lang: Language }) {
  const [sceneIdx, setSceneIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % REEL_SCENES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const current = REEL_SCENES[sceneIdx];

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#1c1813]">
      <AnimatePresence mode="sync">
        <motion.img
          key={current.url}
          src={current.url}
          alt={current.chapter[lang]}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1.12 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.3, ease: [0.22, 1, 0.36, 1] },
            scale: { duration: 6.5, ease: "linear" },
          }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>

      {/* Golden Diamond + Warm Obsidian Editorial Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1c1813]/92 via-[#2a241b]/40 to-[#1c1813]/30" />

      {/* Cinema Chapter Indicator (Auto-playing, no stop/pause button) */}
      <div className="absolute top-24 right-4 sm:right-8 z-20 flex items-center gap-2.5 rounded-full border border-[#d4af37]/50 bg-[#1c1813]/70 backdrop-blur-md px-4 py-1.5 text-[11px] text-[#faf7f0] shadow-lg">
        <Film className="h-3.5 w-3.5 text-[#d4af37]" />
        <span className="hidden sm:inline font-medium tracking-wider">
          {current.chapter[lang]}
        </span>
        <div className="flex items-center gap-1 ml-1">
          {REEL_SCENES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Scene ${idx + 1}`}
              onClick={() => setSceneIdx(idx)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === sceneIdx ? "w-5 bg-[#d4af37]" : "w-1.5 bg-[#faf7f0]/40"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
