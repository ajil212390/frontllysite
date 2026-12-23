"use client";

import { useEffect, useRef } from "react";

interface BrandMotionShowcaseProps {
  className?: string;
}

export function BrandMotionShowcase({ className = "" }: BrandMotionShowcaseProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced && videoRef.current) {
      videoRef.current.pause();
    }
  }, []);

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_20px_50px_-15px_rgba(0,60,180,0.22)] ${className}`}
    >
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-3.5 py-2">
        <span className="text-[10px] font-bold tracking-wider text-[#4E5D78] uppercase">
          Frontlly Brand
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#0052FF]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
          Thrissur
        </span>
      </div>
      <div className="bg-white p-2">
        <video
          ref={videoRef}
          src="/videos/frontlly-logo.mp4"
          poster="/images/frontlly-mark.png"
          autoPlay
          loop
          muted
          playsInline
          aria-label="Frontlly Infotech animated blue ribbon logo"
          className="h-24 w-full rounded-xl object-contain"
        />
      </div>
    </div>
  );
}
