"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

type ServiceId = "app" | "web" | "software";

interface ServiceItem {
  id: ServiceId;
  index: string;
  shortLabel: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  tagline: string;
  description: string;
  badge: string;
  accentBar: string;
  dotColor: string;
  stack: string[];
  highlights: string[];
}

const SERVICES: ServiceItem[] = [
  {
    id: "app",
    index: "01",
    shortLabel: "App Dev",
    title: "App",
    titleAccent: "Development",
    subtitle: "iOS & Android",
    tagline:
      "Fluid cross-platform mobile apps engineered for speed and offline reliability.",
    description:
      "We design and engineer Android and iOS applications tailored for field sales, B2B catalogs, live GPS fleet tracking, and seamless offline-first business workflows.",
    badge: "Mobile Engineering",
    accentBar: "from-[#E63946] via-[#E63946] to-[#0B4DB8]",
    dotColor: "#E63946",
    stack: [
      "Flutter",
      "React Native",
      "Dart",
      "TypeScript",
      "Firebase",
      "REST APIs",
    ],
    highlights: [
      "Single clean codebase for both iOS and Android",
      "Offline-ready sync for field reps & delivery teams",
      "Live GPS telemetry, push alerts & thermal billing",
      "Store deployment & long-term version maintenance",
    ],
  },
  {
    id: "web",
    index: "02",
    shortLabel: "Web Dev",
    title: "Web",
    titleAccent: "Development",
    subtitle: "Sites & Web Apps",
    tagline:
      "Fast, responsive websites and modern dashboards built to convert cleanly.",
    description:
      "From high-converting company sites to complex enterprise dashboards and admin portals, we build accessible, SEO-ready web platforms with crisp interaction design.",
    badge: "Frontend & Full-Stack",
    accentBar: "from-[#0B4DB8] via-[#1D63D8] to-[#E63946]",
    dotColor: "#0B4DB8",
    stack: [
      "React",
      "Next.js",
      "Vue",
      "Tailwind CSS",
      "TypeScript",
      "HTML5 / CSS3",
    ],
    highlights: [
      "SEO-optimized SSR & static websites with Next.js",
      "Interactive admin consoles & real-time dashboards",
      "Modular component systems styled with Tailwind CSS",
      "Fluid, accessible UX across mobile, tablet & desktop",
    ],
  },
  {
    id: "software",
    index: "03",
    shortLabel: "Software Dev",
    title: "Software",
    titleAccent: "Development",
    subtitle: "APIs & Custom ERP",
    tagline:
      "Resilient backends, secure APIs, and scalable enterprise software systems.",
    description:
      "We architect reliable server backends, GST-ready accounting engines, warehouse inventory pipelines, and custom business software tailored strictly to your operations.",
    badge: "Backend & Enterprise",
    accentBar: "from-[#0A0F1C] via-[#0B4DB8] to-[#E63946]",
    dotColor: "#E63946",
    stack: [
      "Django",
      ".NET / ASP.NET Core",
      "Node.js",
      "Express",
      "PostgreSQL",
      "SQL Server",
    ],
    highlights: [
      "Secure RESTful APIs with role-based access control",
      "GST billing, ledger & multi-warehouse stock engines",
      "Optimized PostgreSQL & SQL Server data modeling",
      "Cloud deployment, automated backups & local support",
    ],
  },
];

function MobileServiceCard({ service }: { service: ServiceItem }) {
  return (
    <div className="w-full max-w-full min-w-0 overflow-hidden rounded-[20px] border border-black/10 bg-white shadow-[0_18px_40px_-28px_rgba(11,77,184,0.22)]">
      {/* Flat crisp top accent bar — no rounded-corner clipping */}
      <div className={`h-[3px] w-full bg-gradient-to-r ${service.accentBar}`} />

      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B4DB8]/8 px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-[#0B4DB8] uppercase">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: service.dotColor }}
            />
            {service.subtitle}
          </span>
          <span className="font-mono text-[12px] font-semibold text-[#94A3B8]">
            {service.index}
          </span>
        </div>

        <h3 className="mt-4 font-[family-name:var(--font-plus-jakarta)] text-[26px] leading-[1.08] font-bold tracking-[-0.03em] text-[#0A0A0A]">
          {service.title}{" "}
          <span className="font-light text-[#0B4DB8]">
            {service.titleAccent}
          </span>
        </h3>

        <p className="mt-2.5 text-[14px] leading-[1.65] text-[#475569]">
          {service.tagline}
        </p>

        <ul className="mt-4 space-y-2 border-t border-black/6 pt-4">
          {service.highlights.slice(0, 3).map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[13px] leading-[1.5] text-[#1E293B]"
            >
              <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0B4DB8]/10 text-[#0B4DB8]">
                <Check className="h-2.5 w-2.5" aria-hidden="true" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <p className="mt-4 text-[11.5px] font-medium text-[#64748B]">
          {service.stack.slice(0, 4).join("  ·  ")}
        </p>

        <Link
          href="/#contact"
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B4DB8] px-5 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#093D94]"
        >
          Start {service.shortLabel} Project
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function ArchitecturalCard({
  service,
  isFront,
  tilt,
}: {
  service: ServiceItem;
  isFront: boolean;
  tilt: { x: number; y: number };
}) {
  return (
    <div
      style={
        isFront
          ? {
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transition: "transform 180ms ease-out",
            }
          : undefined
      }
      className={`group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[20px] border p-7 transition-all duration-300 sm:p-9 ${
        isFront
          ? "border-[#0B4DB8]/30 bg-white shadow-[0_28px_60px_-28px_rgba(11,77,184,0.28)]"
          : "border-black/10 bg-[#FAFBFD] shadow-[0_18px_40px_-28px_rgba(10,15,28,0.16)]"
      }`}
    >
      {/* Crisp Top Accent Bar */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${service.accentBar}`}
      />

      {/* Top Section */}
      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-[10.5px] font-bold tracking-[0.18em] text-[#0B4DB8] uppercase">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: service.dotColor }}
            />
            {service.subtitle}
          </span>
          <span className="font-[family-name:var(--font-plus-jakarta)] text-[32px] leading-none font-extralight tracking-[-0.04em] text-[#0A0A0A]/25">
            {service.index}
          </span>
        </div>

        <h3 className="mt-8 font-[family-name:var(--font-plus-jakarta)] text-[34px] leading-[1.02] font-bold tracking-[-0.04em] text-[#0A0A0A] sm:mt-10 sm:text-[40px]">
          <span className="block">{service.title}</span>
          <span className="block font-light text-[#0B4DB8]">
            {service.titleAccent}
          </span>
        </h3>

        <div className="mt-5 h-[1.5px] w-10 bg-[#E63946]" />

        <p className="mt-5 text-[14.5px] leading-[1.7] text-[#475569]">
          {service.tagline}
        </p>
      </div>

      {/* Bottom Minimal Stack & Action */}
      <div className="relative z-10 mt-6 border-t border-black/8 pt-5">
        <p className="text-[12px] font-medium tracking-[0.01em] text-[#64748B]">
          {service.stack.slice(0, 3).join("  ·  ")}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-[12.5px] font-semibold text-[#0A0A0A] transition-colors group-hover:text-[#0B4DB8]">
            View details
          </span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/12 text-[#0A0A0A] transition-all duration-300 group-hover:border-[#0B4DB8] group-hover:bg-[#0B4DB8] group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </div>
  );
}

export function OurServicesShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [activeIndex, setActiveIndex] = useState(1);
  const [displayIndex, setDisplayIndex] = useState(1);
  const [panelVisible, setPanelVisible] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Mobile touch-swipe state
  const touchStartX = useRef<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setIsHovered(true);
    setIsDragging(true);
    touchStartX.current = e.touches[0].clientX;
    setDragOffset(0);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const dx = e.touches[0].clientX - touchStartX.current;
    setDragOffset(dx);
  };

  const handleTouchEnd = () => {
    const threshold = 45;
    if (dragOffset < -threshold) {
      setActiveIndex((prev) => (prev + 1) % SERVICES.length);
    } else if (dragOffset > threshold) {
      setActiveIndex((prev) => (prev - 1 + SERVICES.length) % SERVICES.length);
    }
    touchStartX.current = null;
    setDragOffset(0);
    setIsDragging(false);
    setIsHovered(false);
  };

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
      { threshold: 0.14 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Smooth fade-out -> swap -> fade-in transition on the below tab panel
  useEffect(() => {
    if (activeIndex === displayIndex) return;
    setPanelVisible(false);
    const t = setTimeout(() => {
      setDisplayIndex(activeIndex);
      setPanelVisible(true);
    }, 190);
    return () => clearTimeout(t);
  }, [activeIndex, displayIndex]);

  // Smooth 3D rotation between cards (pauses on hover)
  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SERVICES.length);
      setTilt({ x: 0, y: 0 });
    }, 2400);
    return () => clearInterval(timer);
  }, [isHovered]);

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
    setTilt({ x: 0, y: 0 });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 6, y: px * 8 });
  };

  const current = SERVICES[displayIndex];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative z-10 scroll-mt-20 overflow-hidden border-y border-black/8 bg-white/94 py-16 shadow-[0_24px_60px_-36px_rgba(11,77,184,0.12)] backdrop-blur-[2px] sm:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-10">
        {/* TOP ROW: Editorial Heading Left + 3D Rotating Cards Right */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* LEFT */}
          <div
            className={`min-w-0 transition-all duration-700 ease-out lg:col-span-5 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <span className="inline-flex items-center gap-2 text-[11.5px] font-bold tracking-[0.2em] text-[#0B4DB8] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E63946]" />
              What We Build
            </span>

            <h2 className="mt-4 font-[family-name:var(--font-plus-jakarta)] text-[44px] leading-[0.95] tracking-[-0.04em] sm:text-[74px]">
              <span className="block font-bold text-[#0A0A0A]">Our</span>
              <span className="block font-light text-[#0B4DB8]">Services</span>
            </h2>

            <div className="mt-5 flex items-center gap-1.5 sm:mt-6">
              <div className="h-[2px] w-14 bg-[#0B4DB8]" />
              <div className="h-[2px] w-6 bg-[#E63946]" />
            </div>

            <p className="mt-5 max-w-md text-[15px] leading-[1.75] text-[#4A5568] sm:mt-6 sm:text-[15.5px] sm:leading-[1.78]">
              Focused engineering across{" "}
              <strong className="font-semibold text-[#0A0A0A]">App</strong>,{" "}
              <strong className="font-semibold text-[#0A0A0A]">Web</strong>, and{" "}
              <strong className="font-semibold text-[#0A0A0A]">
                Software Development
              </strong>{" "}
              — built to scale cleanly with your business.
            </p>

            {/* Mobile-only native segmented control */}
            <div className="mt-6 grid grid-cols-3 gap-1 rounded-full border border-black/8 bg-[#F1F5F9]/90 p-1 sm:hidden">
              {SERVICES.map((svc, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    className={`cursor-pointer truncate rounded-full px-2 py-2.5 text-[12px] font-semibold transition-all duration-250 ${
                      isActive
                        ? "bg-[#0B4DB8] text-white"
                        : "text-[#475569]"
                    }`}
                  >
                    {svc.shortLabel}
                  </button>
                );
              })}
            </div>

            {/* Desktop selector pills (unchanged) */}
            <div className="mt-8 hidden flex-wrap gap-2 sm:flex">
              {SERVICES.map((svc, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-[12.5px] font-semibold transition-all duration-300 sm:px-4 sm:text-[13px] ${
                      isActive
                        ? "bg-[#0B4DB8] text-white"
                        : "border border-black/12 bg-white text-[#4A5568] hover:border-[#0B4DB8]/40 hover:text-[#0B4DB8]"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        isActive ? "bg-[#FF6B74]" : "bg-[#E63946]/45"
                      }`}
                    />
                    {svc.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Clean Single Card on Mobile, 3D Rotating Fanned Deck on Tablet/Desktop */}
          <div
            className={`min-w-0 transition-all delay-150 duration-700 ease-out lg:col-span-7 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            {/* Mobile-only swipeable service card carousel */}
            <div className="w-full max-w-full overflow-hidden sm:hidden">
              <div
                className="w-full max-w-full overflow-hidden touch-pan-y"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onTouchCancel={handleTouchEnd}
              >
                <div
                  className={`flex ${
                    isDragging
                      ? ""
                      : "transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  }`}
                  style={{
                    transform: `translate3d(calc(-${activeIndex * 100}% + ${dragOffset}px), 0, 0)`,
                  }}
                >
                  {SERVICES.map((svc) => (
                    <div key={svc.id} className="w-full shrink-0 px-0.5">
                      <MobileServiceCard service={svc} />
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex items-center justify-center gap-2">
                {SERVICES.map((svc, idx) => (
                  <button
                    key={svc.id}
                    type="button"
                    aria-label={`Show ${svc.shortLabel}`}
                    onClick={() => handleSelect(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? "w-7 bg-[#0B4DB8]"
                        : "w-2 bg-[#0B4DB8]/22"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Tablet/Desktop 3D Rotating Fanned Card Deck */}
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => {
                setIsHovered(false);
                setTilt({ x: 0, y: 0 });
              }}
              className="relative mx-auto hidden h-[470px] w-full max-w-[680px] items-center justify-center sm:flex"
              style={{ perspective: "1600px" }}
            >
              {SERVICES.map((service, idx) => {
                const rel =
                  (idx - activeIndex + SERVICES.length) % SERVICES.length;

                let transformStyle = "";
                let zIndex = 10;
                let opacity = 0.88;

                if (rel === 0) {
                  transformStyle =
                    "translateX(0%) translateY(-6px) translateZ(28px) rotateY(0deg) scale(1)";
                  zIndex = 30;
                  opacity = 1;
                } else if (rel === 1) {
                  transformStyle =
                    "translateX(44%) translateY(14px) translateZ(-100px) rotateY(-18deg) rotateZ(2deg) scale(0.84)";
                  zIndex = 20;
                  opacity = 0.9;
                } else {
                  transformStyle =
                    "translateX(-44%) translateY(14px) translateZ(-100px) rotateY(18deg) rotateZ(-2deg) scale(0.84)";
                  zIndex = 20;
                  opacity = 0.9;
                }

                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    aria-label={`Select ${service.shortLabel}`}
                    style={{
                      transform: transformStyle,
                      zIndex,
                      opacity,
                      transition:
                        "transform 720ms cubic-bezier(0.22, 1, 0.36, 1), opacity 520ms ease",
                      transformStyle: "preserve-3d",
                    }}
                    className="absolute h-[440px] w-[350px] cursor-pointer text-left focus-visible:outline-[#0B4DB8]"
                  >
                    <ArchitecturalCard
                      service={service}
                      isFront={rel === 0}
                      tilt={tilt}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* BELOW TAB PANEL — Desktop/Tablet only (mobile card already shows full details) */}
        <div
          className="mt-14 hidden sm:block"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Crisp Sliding Tab Bar — single scrollable row on mobile */}
          <div className="no-scrollbar flex flex-nowrap items-center gap-6 overflow-x-auto border-b border-black/10 pb-px sm:gap-10">
            {SERVICES.map((svc, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={`relative shrink-0 cursor-pointer whitespace-nowrap pb-3.5 text-[13.5px] font-semibold transition-colors sm:pb-4 sm:text-[14px] ${
                    isActive
                      ? "text-[#0A0A0A]"
                      : "text-[#64748B] hover:text-[#0B4DB8]"
                  }`}
                >
                  <span className="mr-1.5 font-mono text-[11px] text-[#E63946] sm:mr-2">
                    {svc.index}
                  </span>
                  {svc.title} {svc.titleAccent}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[2.5px] bg-gradient-to-r from-[#0B4DB8] to-[#E63946] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                    }`}
                    style={{ transformOrigin: "left center" }}
                  />
                </button>
              );
            })}
          </div>

          {/* Smooth Animated Content Area */}
          <div
            className={`mt-6 rounded-[22px] border border-[#0B4DB8]/15 bg-gradient-to-br from-white via-[#F8FAFF] to-[#FFF7F7]/50 p-5 shadow-[0_24px_60px_-32px_rgba(11,77,184,0.18)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:mt-8 sm:rounded-[24px] sm:p-11 ${
              panelVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-2.5 opacity-0"
            }`}
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Copy & Stack */}
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-[#0B4DB8] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E63946]" />
                  {current.badge}
                </span>

                <h3 className="mt-2.5 font-[family-name:var(--font-plus-jakarta)] text-[28px] leading-tight font-bold tracking-[-0.03em] text-[#0A0A0A] sm:text-[38px]">
                  {current.title}{" "}
                  <span className="font-light text-[#0B4DB8]">
                    {current.titleAccent}
                  </span>
                </h3>

                <p className="mt-3 max-w-2xl text-[14.5px] leading-[1.72] text-[#4A5568] sm:mt-4 sm:text-[15.5px] sm:leading-[1.78]">
                  {current.description}
                </p>

                <div className="mt-6 sm:mt-7">
                  <p className="text-[11px] font-bold tracking-[0.16em] text-[#64748B] uppercase">
                    Technologies We Use
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {current.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#0B4DB8]/14 bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#0A0A0A] transition-colors hover:border-[#0B4DB8]/45 hover:text-[#0B4DB8] sm:px-4 sm:text-[13px]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Deliverables & CTA */}
              <div className="flex flex-col justify-between gap-6 border-t border-black/8 pt-6 lg:col-span-5 lg:gap-7 lg:border-t-0 lg:border-l lg:border-black/8 lg:pt-0 lg:pl-10">
                <ul className="space-y-3 sm:space-y-3.5">
                  {current.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[14px] text-[#1E293B] sm:text-[14.5px]"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E63946]/12 text-[#E63946]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/#contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B4DB8] px-7 py-3.5 text-[13.5px] font-semibold text-white transition-all hover:bg-[#093D94] sm:w-fit sm:py-3"
                >
                  Start {current.shortLabel} Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
