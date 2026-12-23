"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";

export function HeroTower() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  // Subtle GPU-composited parallax drift as you scroll between sections
  const y = useTransform(smoothProgress, [0, 1], ["0%", "-6%"]);
  const scale = useTransform(smoothProgress, [0, 1], [1.06, 1.12]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Crisp visible fixed architectural background image with smooth parallax */}
      <motion.div
        className="h-[112%] w-full bg-cover bg-center bg-no-repeat will-change-transform"
        style={{
          backgroundImage: "url('/images/v3/hero-bg-generated.jpg')",
          opacity: 0.78,
          y,
          scale,
        }}
      />
      {/* Gentle white readability veil — keeps curves crisp while text stays razor sharp */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/55 via-white/25 to-white/35" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-white/55" />
    </div>
  );
}
