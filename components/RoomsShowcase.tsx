"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  VolumeX,
  Wifi,
  Users,
  Maximize2,
  ArrowUpRight,
  Compass,
  MoveHorizontal,
  SlidersHorizontal,
} from "lucide-react";
import { ROOMS_DATA, type Language, type RoomItem } from "@/lib/data";
import { TRANSLATIONS } from "@/lib/i18n";
import { EditorialReveal } from "./Reveal";

interface RoomsShowcaseProps {
  lang: Language;
  selectedRoomId: string;
  onSelectRoom: (room: RoomItem) => void;
}

export function RoomsShowcase({
  lang,
  selectedRoomId,
  onSelectRoom,
}: RoomsShowcaseProps) {
  const t = TRANSLATIONS[lang].rooms;
  const [activeAngles, setActiveAngles] = useState<Record<string, number>>({});
  const [panOffsets, setPanOffsets] = useState<Record<string, number>>({});
  const [tilt, setTilt] = useState<Record<string, { rx: number; ry: number }>>({});
  const [filterMode, setFilterMode] = useState<"all" | "ultra" | "family">("all");

  const filteredRooms = ROOMS_DATA.filter((room) => {
    if (filterMode === "ultra") return room.soundproofDb >= 50;
    if (filterMode === "family") return room.maxGuests >= 5;
    return true;
  });

  const handleMouseMove = (
    roomId: string,
    e: React.MouseEvent<HTMLElement>
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt((prev) => ({
      ...prev,
      [roomId]: { rx: -y * 6, ry: x * 8 },
    }));
  };

  const resetTilt = (roomId: string) => {
    setTilt((prev) => ({ ...prev, [roomId]: { rx: 0, ry: 0 } }));
  };

  return (
    <section
      id="rooms"
      className="py-24 sm:py-32 px-4 sm:px-8 bg-[#f2ead9]/45 backdrop-blur-[2px] border-t border-[#d4af37]/30"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <EditorialReveal className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#a8842a] mb-3">
              <Compass className="h-4 w-4 text-[#d4af37]" />
              <span>{t.eyebrow} • 3D Tour</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#1c1813] leading-[1.08] mb-5">
              {t.title}
            </h2>
            <p className="text-base sm:text-lg text-[#5c554c] leading-relaxed">
              {t.subtitle}
            </p>
          </EditorialReveal>

          {/* Interactive Room Filter Pills */}
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#faf7f0] border border-[#d4af37]/40 p-1.5 shadow-sm">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#a8842a] ml-2" />
            {[
              { key: "all" as const, label: lang === "ru" ? "Все номера" : "All Suites" },
              { key: "ultra" as const, label: lang === "ru" ? "Тишина 50+ дБ" : "50+ dB Quiet" },
              { key: "family" as const, label: lang === "ru" ? "Для семьи" : "Family (5+)" },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilterMode(item.key)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  filterMode === item.key
                    ? "bg-[#1c1813] text-[#faf7f0]"
                    : "text-[#5c554c] hover:text-[#1c1813]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          style={{ perspective: "1200px" }}
        >
          {filteredRooms.map((room, idx) => {
            const angleIdx = activeAngles[room.id] ?? 0;
            const currentPhoto = room.galleryUrls[angleIdx] ?? room.galleryUrls[0];
            const panX = panOffsets[room.id] ?? 0;
            const cardTilt = tilt[room.id] ?? { rx: 0, ry: 0 };
            const isSelected = selectedRoomId === room.id;

            return (
              <motion.article
                key={room.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                animate={{
                  rotateX: cardTilt.rx,
                  rotateY: cardTilt.ry,
                }}
                onMouseMove={(e) => handleMouseMove(room.id, e)}
                onMouseLeave={() => resetTilt(room.id)}
                style={{ transformStyle: "preserve-3d" }}
                className={`group rounded-3xl bg-[#faf7f0] border transition-colors duration-500 overflow-hidden shadow-[0_22px_55px_-25px_rgba(28,24,19,0.25)] ${
                  isSelected
                    ? "border-[#d4af37] ring-2 ring-[#d4af37]/30"
                    : "border-[#d4af37]/30 hover:border-[#d4af37]"
                }`}
              >
                {/* 3D Interactive Panorama & Multi-Angle Viewer */}
                <div className="relative h-72 sm:h-84 overflow-hidden bg-[#e6dac2]">
                  <motion.img
                    key={currentPhoto.url + angleIdx}
                    initial={{ opacity: 0.7, scale: 1.08 }}
                    animate={{
                      opacity: 1,
                      scale: 1.12,
                      x: `${panX}%`,
                    }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    src={currentPhoto.url}
                    alt={`${room.name[lang]} — ${currentPhoto.angle[lang]}`}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1c1813]/78 via-transparent to-transparent" />

                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1c1813]/90 backdrop-blur-sm border border-[#d4af37]/40 px-3 py-1 text-xs font-medium text-[#faf7f0]">
                      <VolumeX className="h-3.5 w-3.5 text-[#d4af37]" />
                      {room.category[lang]}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#faf7f0]/92 backdrop-blur-sm px-3 py-1 text-xs font-medium text-[#1c1813]">
                      <Wifi className="h-3.5 w-3.5 text-[#a8842a]" />
                      1 Gbps
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full diamond-gradient px-3 py-1 text-xs font-bold text-[#1c1813] shadow-sm">
                      <Users className="h-3.5 w-3.5" />
                      {t.maxGuests.replace("{n}", String(room.maxGuests))}
                    </span>
                  </div>

                  {/* 3D Pan Controls */}
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-[#1c1813]/75 backdrop-blur-md border border-[#d4af37]/30 p-1 text-[10px] font-semibold text-[#faf7f0]">
                    <MoveHorizontal className="h-3 w-3 mx-1 text-[#d4af37]" />
                    {[
                      { label: "L", val: 4 },
                      { label: "C", val: 0 },
                      { label: "R", val: -4 },
                    ].map((pos) => (
                      <button
                        key={pos.label}
                        type="button"
                        onClick={() =>
                          setPanOffsets((prev) => ({ ...prev, [room.id]: pos.val }))
                        }
                        className={`px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
                          panX === pos.val
                            ? "bg-[#d4af37] text-[#1c1813]"
                            : "hover:bg-[#faf7f0]/20"
                        }`}
                      >
                        {pos.label}
                      </button>
                    ))}
                  </div>

                  {/* Angle Switcher Pills */}
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#faf7f0]/95">
                      {t.galleryAngles} {currentPhoto.angle[lang]}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {room.galleryUrls.map((_, gIdx) => (
                        <button
                          key={gIdx}
                          type="button"
                          onClick={() =>
                            setActiveAngles((prev) => ({ ...prev, [room.id]: gIdx }))
                          }
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                            angleIdx === gIdx
                              ? "bg-[#d4af37] text-[#1c1813]"
                              : "bg-[#1c1813]/65 text-[#faf7f0] hover:bg-[#1c1813]/90"
                          }`}
                        >
                          {gIdx + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1c1813]">
                      {room.name[lang]}
                    </h3>
                    <div className="flex items-center gap-3 text-xs font-medium text-[#6b6257]">
                      <span className="inline-flex items-center gap-1">
                        <Maximize2 className="h-3.5 w-3.5 text-[#a8842a]" />
                        {t.sqm.replace("{n}", String(room.sizeSqm))}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5 text-[#a8842a]" />
                        {t.maxGuests.replace("{n}", String(room.maxGuests))}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-[#5c554c] leading-relaxed mb-5">
                    {room.description[lang]}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {room.highlights[lang].map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-[#f2ead9] border border-[#d4af37]/25 px-3 py-1 text-xs font-medium text-[#2a241b]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="pt-5 border-t border-[#e6dac2] flex flex-wrap items-center justify-between gap-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="block text-[11px] uppercase tracking-wider text-[#a8842a]">
                          {t.adultRate}
                        </span>
                        <span className="font-semibold text-[#1c1813]">
                          ${room.adultHourlyRate}
                          <span className="text-xs font-normal text-[#6b6257]">
                            {t.perHour}
                          </span>
                        </span>
                        <span className="block text-xs text-[#6b6257]">
                          ${room.adultDailyRate} {t.perDay}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[11px] uppercase tracking-wider text-[#a8842a]">
                          {t.childRate}
                        </span>
                        <span className="font-semibold text-[#1c1813]">
                          ${room.childHourlyRate}
                          <span className="text-xs font-normal text-[#6b6257]">
                            {t.perHour}
                          </span>
                        </span>
                        <span className="block text-xs text-[#6b6257]">
                          ${room.childDailyRate} {t.perDay}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectRoom(room)}
                      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition-all cursor-pointer ${
                        isSelected
                          ? "diamond-gradient text-[#1c1813] shadow"
                          : "bg-[#1c1813] text-[#faf7f0] hover:bg-[#d4af37] hover:text-[#1c1813]"
                      }`}
                    >
                      {t.selectRoom}
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
