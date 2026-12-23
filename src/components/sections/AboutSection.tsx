"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const PILLARS = [
  {
    index: "01",
    title: "Built for Real Workflows",
    description:
      "We shape software around how your team actually bills, tracks, and delivers—never rigid templates.",
    accent: "#E63946",
  },
  {
    index: "02",
    title: "End-to-End Ownership",
    description:
      "From UX discovery and API architecture to cloud rollout and long-term maintenance under one roof.",
    accent: "#0B4DB8",
  },
  {
    index: "03",
    title: "Local Support, Global Standards",
    description:
      "Headquartered in Thrissur, Kerala with direct onboarding, clear communication, and clean engineering.",
    accent: "#E63946",
  },
] as const;

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    description:
      "We map your daily workflows, user roles, integrations, and real bottlenecks before writing a line of code.",
    deliverable: "Requirements Blueprint & Roadmap",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Clean interface prototypes and relational data models built for clarity, speed, and long-term maintainability.",
    deliverable: "Interactive Screens & System Schema",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Iterative engineering across mobile, web, and backend APIs with weekly demos and real-world testing.",
    deliverable: "Production Apps, Web & Secure APIs",
  },
  {
    step: "04",
    title: "Support",
    description:
      "Smooth deployment, team onboarding, and dependable local support as your business grows.",
    deliverable: "Live Monitoring & Continuous Updates",
  },
] as const;

const CORE_STACK = [
  "Flutter",
  "Next.js",
  "React",
  "TypeScript",
  "ASP.NET Core",
  "Django",
  "PostgreSQL",
  "SQL Server",
] as const;

const METRICS = [
  { value: "3+", label: "Core Disciplines", detail: "App, Web & Custom Software" },
  { value: "100%", label: "Custom Tailored", detail: "Built strictly to your workflow" },
  { value: "24h", label: "Response Window", detail: "Direct Thrissur engineering team" },
] as const;

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 scroll-mt-20 border-y border-black/8 bg-white/94 py-16 shadow-[0_24px_60px_-36px_rgba(11,77,184,0.12)] backdrop-blur-[2px] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-10">
        {/* TOP ROW: Clean Editorial Intro Left + Open Hairline Process List Right */}
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT */}
          <div
            className={`transition-all duration-700 ease-out lg:col-span-5 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#0B4DB8] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E63946]" />
              Who We Are
            </span>

            <h2 className="mt-4 font-[family-name:var(--font-plus-jakarta)] text-[44px] leading-[0.94] tracking-[-0.04em] sm:text-[68px] lg:text-[74px]">
              <span className="block font-bold text-[#0A0A0A]">About</span>
              <span className="block font-light text-[#0B4DB8]">Frontlly</span>
            </h2>

            <div className="mt-6 flex items-center gap-1.5">
              <div className="h-[2px] w-14 bg-[#0B4DB8]" />
              <div className="h-[2px] w-6 bg-[#E63946]" />
            </div>

            <p className="mt-6 text-[15px] leading-[1.8] text-[#4A5568] sm:text-[15.5px]">
              <strong className="font-semibold text-[#0A0A0A]">
                Frontlly Infotech Private Limited
              </strong>{" "}
              is a software engineering startup based in{" "}
              <strong className="font-semibold text-[#0A0A0A]">
                Thrissur, Kerala
              </strong>
              . We build fast mobile apps, modern web platforms, and dependable
              custom software that replace clunky spreadsheets and manual work.
            </p>

            {/* Mission & Vision — minimal border-top editorial split */}
            <div className="mt-8 grid gap-6 border-t border-black/10 pt-6 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-bold tracking-[0.16em] text-[#0B4DB8] uppercase">
                  Mission
                </p>
                <p className="mt-2 text-[14px] leading-[1.68] text-[#475569]">
                  Give ambitious teams clear, reliable digital tools that
                  simplify daily operations and scale with confidence.
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-[0.16em] text-[#E63946] uppercase">
                  Vision
                </p>
                <p className="mt-2 text-[14px] leading-[1.68] text-[#475569]">
                  To be the trusted engineering partner for enterprises seeking
                  clarity, speed, and lasting product quality.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <Link
                href="/#contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B4DB8] px-7 py-3.5 text-[13.5px] font-semibold text-white transition-all hover:bg-[#093D94] sm:w-auto sm:py-3"
              >
                Work With Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <span className="inline-flex items-center justify-center gap-1.5 text-[13px] font-medium text-[#52525B] sm:justify-start">
                <MapPin className="h-3.5 w-3.5 text-[#E63946]" aria-hidden="true" />
                Thrissur, Kerala
              </span>
            </div>
          </div>

          {/* RIGHT: Clean, Open Editorial "How We Ship" Accordion List (no nested box soup) */}
          <div
            className={`transition-all delay-150 duration-700 ease-out lg:col-span-7 lg:pl-6 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <div className="flex items-center justify-between border-b border-[#0A0A0A] pb-4">
              <span className="text-[11.5px] font-bold tracking-[0.2em] text-[#0A0A0A] uppercase">
                How We Ship
              </span>
              <span className="font-mono text-[11px] tracking-[0.12em] text-[#64748B]">
                01 — 04 PROCESS
              </span>
            </div>

            <div className="divide-y divide-black/10">
              {PROCESS_STEPS.map((item, idx) => {
                const isActive = idx === activeStep;
                return (
                  <ScrollReveal key={item.step} delay={idx * 0.06} y={20}>
                  <button
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    onMouseEnter={() => setActiveStep(idx)}
                    aria-expanded={isActive}
                    className={`group relative block w-full cursor-pointer py-6 pl-5 text-left transition-colors sm:py-7 sm:pl-6 ${
                      isActive ? "bg-[#F8FAFF]/80" : "hover:bg-[#F8FAFF]/40"
                    }`}
                  >
                    {/* Crisp left indicator bar */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-[3px] transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-b from-[#0B4DB8] to-[#E63946] opacity-100"
                          : "bg-black/10 opacity-0 group-hover:opacity-60"
                      }`}
                    />

                    <div className="flex items-center justify-between gap-4 pr-2 sm:pr-4">
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span
                          className={`font-mono text-[12px] font-bold transition-colors ${
                            isActive ? "text-[#E63946]" : "text-[#94A3B8]"
                          }`}
                        >
                          {item.step}
                        </span>
                        <h3
                          className={`font-[family-name:var(--font-plus-jakarta)] text-[24px] leading-tight tracking-[-0.03em] transition-colors sm:text-[30px] ${
                            isActive
                              ? "font-bold text-[#0A0A0A]"
                              : "font-light text-[#475569] group-hover:text-[#0A0A0A]"
                          }`}
                        >
                          {item.title}
                        </h3>
                      </div>

                      <ArrowUpRight
                        className={`h-5 w-5 shrink-0 transition-all duration-300 ${
                          isActive
                            ? "rotate-45 text-[#0B4DB8]"
                            : "text-[#94A3B8] group-hover:text-[#0B4DB8]"
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isActive
                          ? "mt-3 grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden pl-9 pr-4 sm:pl-12">
                        <p className="max-w-xl text-[14.5px] leading-[1.7] text-[#475569]">
                          {item.description}
                        </p>
                        <p className="mt-3 text-[12px] font-semibold tracking-[0.04em] text-[#0B4DB8]">
                          Output:{" "}
                          <span className="font-medium text-[#334155]">
                            {item.deliverable}
                          </span>
                        </p>
                      </div>
                    </div>
                  </button>
                  </ScrollReveal>
                );
              })}
            </div>

            {/* Clean inline stack line (no boxed pills) */}
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-black/10 pt-5 text-[12.5px] text-[#475569]">
              <span className="mr-1 font-mono text-[10.5px] font-bold tracking-[0.16em] text-[#0A0A0A] uppercase">
                Stack
              </span>
              {CORE_STACK.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-3">
                  <span className="font-medium text-[#1E293B]">{tech}</span>
                  {idx < CORE_STACK.length - 1 && (
                    <span className="h-1 w-1 rounded-full bg-[#0B4DB8]/30" />
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* FULL-WIDTH METRICS BAND — Compact 3-col on mobile, Spacious Swiss on desktop */}
        <div
          className={`mt-14 grid grid-cols-3 gap-3 border-y border-black/10 py-8 transition-all delay-150 duration-700 ease-out sm:mt-20 sm:gap-8 sm:py-12 ${
            inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          {METRICS.map((m) => (
            <div
              key={m.label}
              className="border-r border-black/10 pr-2 last:border-r-0 last:pr-0 sm:pr-8"
            >
              <p className="font-[family-name:var(--font-plus-jakarta)] text-[28px] leading-none font-light tracking-[-0.04em] text-[#0B4DB8] sm:text-[56px]">
                {m.value}
              </p>
              <p className="mt-2 text-[11.5px] leading-tight font-bold text-[#0A0A0A] sm:mt-3 sm:text-[15px]">
                {m.label}
              </p>
              <p className="mt-1 hidden text-[13.5px] text-[#64748B] sm:block">
                {m.detail}
              </p>
            </div>
          ))}
        </div>

        {/* BOTTOM ROW: Clean Flat Editorial Pillars */}
        <div className="mt-12 grid gap-6 sm:mt-14 md:grid-cols-3">
          {PILLARS.map((pillar, idx) => (
            <ScrollReveal key={pillar.index} delay={idx * 0.08} y={24}>
              <div className="group relative border-t-2 border-black/12 bg-white pt-6 transition-colors duration-300 hover:border-[#0B4DB8]">
                <span
                  aria-hidden="true"
                  className="absolute -top-[2px] left-0 h-[2px] w-10 transition-all duration-300 group-hover:w-20"
                  style={{ backgroundColor: pillar.accent }}
                />
                <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#64748B]">
                  {pillar.index}
                </span>
                <h3 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[21px] font-bold tracking-[-0.025em] text-[#0A0A0A]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.7] text-[#475569]">
                  {pillar.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
