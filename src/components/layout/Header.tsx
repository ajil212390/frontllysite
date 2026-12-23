"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/data/site";

type SectionId = "home" | "services" | "about" | "contact";

const DESKTOP_LINKS: Array<{ label: string; href: string; sectionId: SectionId }> = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "Services", href: "/#services", sectionId: "services" },
  { label: "About", href: "/#about", sectionId: "about" },
];

const MOBILE_LINKS: Array<{ label: string; href: string; sectionId: SectionId }> = [
  { label: "Services", href: "/#services", sectionId: "services" },
  { label: "About", href: "/#about", sectionId: "about" },
];

const SECTION_IDS: SectionId[] = ["home", "services", "about", "contact"];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("home");

  // Track scroll depth & live active section on homepage
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);

      if (pathname !== "/") return;

      const docHeight = document.documentElement.scrollHeight;
      if (window.innerHeight + y >= docHeight - 120) {
        setActiveSection("contact");
        return;
      }

      const probeY = y + 140;
      let current: SectionId = "home";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: SectionId
  ) => {
    if (pathname !== "/") {
      return;
    }

    e.preventDefault();
    setActiveSection(sectionId);

    if (sectionId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", "/");
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `/#${sectionId}`);
    }
  };

  return (
    <header className="pointer-events-none sticky top-0 z-40 px-3.5 pt-3 sm:px-6 sm:pt-4">
      <div className="pointer-events-auto mx-auto max-w-[960px]">
        {/* Floating Glass Pill Bar */}
        <div
          className={`flex items-center justify-between gap-2 rounded-full border py-1.5 pr-1.5 pl-3.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-4 sm:py-2 sm:pr-2.5 sm:pl-5 ${
            scrolled
              ? "border-black/10 bg-white/92 shadow-[0_12px_36px_-14px_rgba(11,77,184,0.2)] backdrop-blur-xl"
              : "border-black/8 bg-white/82 shadow-[0_8px_28px_-14px_rgba(10,15,28,0.12)] backdrop-blur-lg"
          }`}
        >
          {/* Left: Clean Company Logo (tapping scrolls Home) */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "home")}
            aria-label={`${SITE_CONFIG.companyName} Home`}
            className="group inline-flex shrink-0 items-center focus-visible:outline-[#0B4DB8]"
          >
            <span className="relative block h-8 w-[44px] shrink-0 transition-transform duration-200 group-hover:scale-[1.04] sm:h-9 sm:w-[50px]">
              <Image
                src="/images/logo/frontlly-header-logo.png"
                alt="Frontlly Infotech"
                fill
                sizes="50px"
                className="object-contain object-left"
                priority
              />
            </span>
          </Link>

          {/* Mobile Center: Direct one-tap links (no hamburger menu needed) */}
          <nav
            aria-label="Mobile Navigation"
            className="flex items-center gap-0.5 md:hidden"
          >
            {MOBILE_LINKS.map((item) => {
              const isActive =
                pathname === "/" && activeSection === item.sectionId;
              return (
                <Link
                  key={item.sectionId}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.sectionId)}
                  className={`rounded-full px-3 py-1.5 text-[13px] tracking-tight transition-all duration-200 ${
                    isActive
                      ? "bg-[#0B4DB8]/10 font-semibold text-[#0B4DB8]"
                      : "font-medium text-[#334155] hover:text-[#0A0A0A]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Center: Full clean links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {DESKTOP_LINKS.map((item) => {
              const isActive =
                pathname === "/" && activeSection === item.sectionId;
              return (
                <Link
                  key={item.sectionId}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.sectionId)}
                  className={`rounded-full px-4 py-1.5 text-[13.5px] tracking-tight transition-all duration-200 ${
                    isActive
                      ? "bg-[#0B4DB8]/10 font-semibold text-[#0B4DB8]"
                      : "font-medium text-[#334155] hover:bg-black/4 hover:text-[#0A0A0A]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Single Primary Contact Pill */}
          <Link
            href="/#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className={`inline-flex shrink-0 rounded-full px-4 py-2 text-[12.5px] font-semibold text-white transition-colors sm:px-5 sm:text-[13px] ${
              pathname === "/" && activeSection === "contact"
                ? "bg-[#093D94]"
                : "bg-[#0B4DB8] hover:bg-[#093D94]"
            }`}
          >
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}
