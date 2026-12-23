"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 950);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="frontlly-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading Frontlly Infotech"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            {/* Brand Logo */}
            <div className="relative h-16 w-[84px] sm:h-[72px] sm:w-[96px]">
              <Image
                src="/images/logo/frontlly-header-logo.png"
                alt="Frontlly Infotech"
                fill
                sizes="96px"
                className="object-contain"
                priority
              />
            </div>

            {/* Razor-thin architectural progress bar */}
            <div className="mt-7 h-[2px] w-44 overflow-hidden rounded-full bg-black/8 sm:w-52">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 0.85,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: "0% 50%" }}
                className="h-full w-full bg-gradient-to-r from-[#0B4DB8] via-[#2563EB] to-[#E63946]"
              />
            </div>

            {/* Minimal Swiss tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="mt-4 text-[10px] font-bold tracking-[0.24em] text-[#64748B] uppercase"
            >
              Frontlly Infotech
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
