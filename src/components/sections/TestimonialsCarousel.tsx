"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/site";

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((current) => (current === 0 ? TESTIMONIALS.length - 1 : current - 1));
  const next = () =>
    setIndex((current) => (current === TESTIMONIALS.length - 1 ? 0 : current + 1));

  const active = TESTIMONIALS[index];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Client Testimonials"
      className="card-bento relative overflow-hidden p-8 sm:p-11"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-44 w-44 rounded-full bg-[#00D4FF]/10 blur-3xl"
      />

      <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0052FF]">
              <Quote className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="flex items-center gap-1 text-amber-400" aria-label="5 out of 5 rating">
              {[0, 1, 2, 3, 4].map((star) => (
                <Star key={star} className="h-4 w-4 fill-current" aria-hidden="true" />
              ))}
            </div>
          </div>

          <blockquote
            aria-live="polite"
            className="text-lg leading-relaxed font-medium text-[#071126] sm:text-xl"
          >
            &ldquo;{active.quote}&rdquo;
          </blockquote>

          <div className="mt-6 flex items-center gap-3">
            <div
              aria-hidden="true"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#0052FF] to-[#00C6FF] text-sm font-bold text-white"
            >
              {index + 1}
            </div>
            <div>
              <p className="font-bold text-[#071126]">{active.name}</p>
              <p className="text-sm text-[#4E5D78]">
                {active.role}, {active.company}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 self-start md:self-end">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[#071126] transition-colors hover:border-[#0052FF] hover:bg-[#0052FF] hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[#071126] transition-colors hover:border-[#0052FF] hover:bg-[#0052FF] hover:text-white"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-7 flex items-center gap-2" role="tablist" aria-label="Select testimonial">
        {TESTIMONIALS.map((item, idx) => (
          <button
            key={item.name}
            type="button"
            role="tab"
            aria-selected={idx === index}
            aria-label={`Testimonial ${idx + 1}`}
            onClick={() => setIndex(idx)}
            className={`h-2 rounded-full transition-all ${
              idx === index
                ? "w-8 bg-gradient-to-r from-[#0052FF] to-[#00D4FF]"
                : "w-2.5 bg-slate-200 hover:bg-slate-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
