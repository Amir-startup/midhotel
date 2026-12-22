"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pause, Play, Film } from "lucide-react";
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
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % REEL_SCENES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [playing]);

  const current = REEL_SCENES[sceneIdx];

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0b406f]">
      <AnimatePresence mode="sync">
        <motion.img
          key={current.url}
          src={current.url}
          alt={current.chapter[lang]}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: playing ? 1.12 : 1.06 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
            scale: { duration: 7, ease: "linear" },
          }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>

      {/* Deep Maritime Blue + Warm Charcoal Editorial Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#16202a]/92 via-[#0b406f]/35 to-[#222325]/30" />

      {/* Cinema Reel Controls in Top-Right Safe Area */}
      <div className="absolute top-24 right-4 sm:right-8 z-20 flex items-center gap-2 rounded-full border border-[#dcb47a]/40 bg-[#16202a]/65 backdrop-blur-md px-3.5 py-1.5 text-[11px] text-[#f7f3ec]">
        <Film className="h-3.5 w-3.5 text-[#dcb47a]" />
        <span className="hidden sm:inline font-medium tracking-wider">
          {current.chapter[lang]}
        </span>
        <div className="flex items-center gap-1 mx-1">
          {REEL_SCENES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Scene ${idx + 1}`}
              onClick={() => setSceneIdx(idx)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === sceneIdx ? "w-5 bg-[#dcb47a]" : "w-1.5 bg-[#f7f3ec]/40"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label={playing ? "Pause film" : "Play film"}
          onClick={() => setPlaying((p) => !p)}
          className="h-6 w-6 rounded-full bg-[#f7f3ec]/15 hover:bg-[#dcb47a] hover:text-[#222325] flex items-center justify-center transition-colors cursor-pointer"
        >
          {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
        </button>
      </div>
    </div>
  );
}
