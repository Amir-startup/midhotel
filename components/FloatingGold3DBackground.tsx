"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function FloatingGold3DBackground() {
  const { scrollYProgress } = useScroll();
  const yLayer1 = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const yLayer2 = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const rotateScroll = useTransform(scrollYProgress, [0, 1], [-2, 4]);

  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 6;
      const ny = (e.clientY / window.innerHeight - 0.5) * 6;
      setMouseTilt({ x: -ny, y: nx });
    };
    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      style={{ perspective: "1400px" }}
    >
      {/* 3D Floating Golden Silk Wall */}
      <motion.div
        style={{
          y: yLayer1,
          rotateX: mouseTilt.x,
          rotateY: mouseTilt.y,
          transformStyle: "preserve-3d",
        }}
        transition={{ type: "spring", stiffness: 45, damping: 20 }}
        className="absolute -inset-12"
      >
        <img
          src="/images/gold-silk-bg.jpg"
          alt=""
          className="h-full w-full object-cover animate-gold-float opacity-48"
        />
      </motion.div>

      {/* 3D Floating Architectural Hotel Arches & Gold Panels */}
      <motion.div
        style={{ y: yLayer2, rotateZ: rotateScroll, transformStyle: "preserve-3d" }}
        className="absolute inset-0 flex items-center justify-around opacity-35"
      >
        <motion.div
          animate={{ y: [0, -24, 0], rotateY: [-6, 6, -6] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="w-72 h-[440px] rounded-t-full border border-[#d4af37]/60 bg-gradient-to-b from-[#d4af37]/20 via-transparent to-transparent shadow-[0_25px_70px_-20px_rgba(212,175,55,0.4)]"
        />
        <motion.div
          animate={{ y: [0, 26, 0], rotateY: [8, -8, 8] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="hidden md:block w-80 h-[500px] rounded-3xl border border-[#d4af37]/50 bg-gradient-to-tr from-[#e8cd79]/15 via-transparent to-[#d4af37]/10 rotate-6 shadow-[0_25px_80px_-20px_rgba(212,175,55,0.35)]"
        />
        <motion.div
          animate={{ y: [0, -18, 0], rotateX: [5, -5, 5] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="hidden lg:block w-64 h-[380px] rounded-t-full border border-[#d4af37]/55 bg-gradient-to-b from-[#d4af37]/18 via-transparent to-transparent"
        />
      </motion.div>

      {/* Warm Readability Veil so all text stays crisp */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#faf7f0]/68 via-[#faf7f0]/64 to-[#faf7f0]/72 backdrop-blur-[1.5px]" />
    </div>
  );
}
