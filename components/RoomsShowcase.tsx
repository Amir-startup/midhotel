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
    <section id="rooms" className="py-24 sm:py-32 px-4 sm:px-8 bg-[#eae2d3]/65 border-t border-[#dcb47a]/30">
      <div className="mx-auto max-w-7xl">
        <EditorialReveal className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#0b406f] mb-3">
            <Compass className="h-4 w-4 text-[#dcb47a]" />
            <span>{t.eyebrow} • 3D Tour</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#222325] leading-[1.08] mb-5">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-[#5c554c] leading-relaxed">
            {t.subtitle}
          </p>
        </EditorialReveal>

        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          style={{ perspective: "1200px" }}
        >
          {ROOMS_DATA.map((room, idx) => {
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
                className={`group rounded-3xl bg-[#faf7f2] border transition-colors duration-500 overflow-hidden shadow-[0_22px_55px_-25px_rgba(40,39,39,0.28)] ${
                  isSelected
                    ? "border-[#344541] ring-2 ring-[#344541]/20"
                    : "border-[#dfd3c0] hover:border-[#b89b72]"
                }`}
              >
                {/* 3D Interactive Panorama & Multi-Angle Viewer */}
                <div className="relative h-72 sm:h-84 overflow-hidden bg-[#dfd3c0]">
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
                  <div className="absolute inset-0 bg-gradient-to-t from-[#282727]/75 via-transparent to-transparent" />

                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#344541]/90 backdrop-blur-sm px-3 py-1 text-xs font-medium text-[#f5f2ef]">
                      <VolumeX className="h-3.5 w-3.5 text-[#10e98e]" />
                      {room.category[lang]}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#f5f2ef]/90 backdrop-blur-sm px-3 py-1 text-xs font-medium text-[#282727]">
                      <Wifi className="h-3.5 w-3.5 text-[#344541]" />
                      1 Gbps
                    </span>
                  </div>

                  {/* 3D Pan Controls (Left / Center / Right) */}
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-[#282727]/70 backdrop-blur-md p-1 text-[10px] font-semibold text-[#f5f2ef]">
                    <MoveHorizontal className="h-3 w-3 mx-1 text-[#10e98e]" />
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
                            ? "bg-[#f5f2ef] text-[#282727]"
                            : "hover:bg-[#f5f2ef]/20"
                        }`}
                      >
                        {pos.label}
                      </button>
                    ))}
                  </div>

                  {/* Angle Switcher Pills */}
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#f5f2ef]/95">
                      {t.galleryAngles} {currentPhoto.angle[lang]}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {room.galleryUrls.map((g, gIdx) => (
                        <button
                          key={gIdx}
                          type="button"
                          onClick={() =>
                            setActiveAngles((prev) => ({ ...prev, [room.id]: gIdx }))
                          }
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                            angleIdx === gIdx
                              ? "bg-[#f5f2ef] text-[#282727]"
                              : "bg-[#282727]/60 text-[#f5f2ef] hover:bg-[#282727]/85"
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
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#282727]">
                      {room.name[lang]}
                    </h3>
                    <div className="flex items-center gap-3 text-xs font-medium text-[#6b6257]">
                      <span className="inline-flex items-center gap-1">
                        <Maximize2 className="h-3.5 w-3.5" />
                        {t.sqm.replace("{n}", String(room.sizeSqm))}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" />
                        {t.maxGuests.replace("{n}", String(room.maxGuests))}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-[#5c554c] leading-relaxed mb-5">
                    {room.description[lang]}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {room.highlights[lang].map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-[#ebe3d5]/80 px-3 py-1 text-xs font-medium text-[#3f3a34]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Separate Adult & Child Pricing + Select CTA */}
                  <div className="pt-5 border-t border-[#e4dacb] flex flex-wrap items-center justify-between gap-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="block text-[11px] uppercase tracking-wider text-[#7a6b58]">
                          {t.adultRate}
                        </span>
                        <span className="font-semibold text-[#282727]">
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
                        <span className="block text-[11px] uppercase tracking-wider text-[#7a6b58]">
                          {t.childRate}
                        </span>
                        <span className="font-semibold text-[#344541]">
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

                    <a
                      href="#booking"
                      onClick={() => onSelectRoom(room)}
                      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                        isSelected
                          ? "bg-[#344541] text-[#f5f2ef]"
                          : "bg-[#282727] text-[#f5f2ef] hover:bg-[#344541]"
                      }`}
                    >
                      {t.selectRoom}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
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
