"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

type SectionId = "home" | "services" | "about" | "contact";

const HEADER_LINKS: Array<{ label: string; href: string; sectionId: SectionId }> = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "Services", href: "/#services", sectionId: "services" },
  { label: "About", href: "/#about", sectionId: "about" },
];

const SECTION_IDS: SectionId[] = ["home", "services", "about", "contact"];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("home");

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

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

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: SectionId
  ) => {
    setMenuOpen(false);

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
    <header className="pointer-events-none sticky top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
      <div className="pointer-events-auto mx-auto max-w-[960px]">
        {/* Floating Glass Pill Bar */}
        <div
          className={`flex items-center justify-between gap-4 rounded-full border py-2 pr-2.5 pl-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:py-2 sm:pr-2.5 sm:pl-5 ${
            scrolled || menuOpen
              ? "border-black/10 bg-white/90 shadow-[0_12px_36px_-14px_rgba(11,77,184,0.22)] backdrop-blur-xl"
              : "border-black/8 bg-white/78 shadow-[0_8px_28px_-14px_rgba(10,15,28,0.14)] backdrop-blur-lg"
          }`}
        >
          {/* Left: Logo + crisp wordmark */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "home")}
            aria-label={`${SITE_CONFIG.companyName} Home`}
            className="group inline-flex shrink-0 items-center gap-2 focus-visible:outline-[#0B4DB8]"
          >
            <span className="relative block h-8 w-[40px] shrink-0 transition-transform duration-200 group-hover:scale-[1.04]">
              <Image
                src="/images/logo/frontlly-header-logo.png"
                alt="Frontlly Infotech"
                fill
                sizes="40px"
                className="object-contain object-left"
                priority
              />
            </span>
            <span className="font-[family-name:var(--font-plus-jakarta)] text-[15px] font-bold tracking-[-0.02em] text-[#0A0A0A]">
              Frontlly
            </span>
          </Link>

          {/* Center: Short clean links with active pill */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {HEADER_LINKS.map((item) => {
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

          {/* Right: Single primary CTA + mobile menu toggle */}
          <div className="flex items-center gap-2">
            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className={`hidden rounded-full px-5 py-2 text-[13px] font-semibold text-white transition-all sm:inline-flex ${
                pathname === "/" && activeSection === "contact"
                  ? "bg-[#093D94] shadow-[0_6px_18px_-6px_rgba(11,77,184,0.8)]"
                  : "bg-[#0B4DB8] hover:bg-[#093D94]"
              }`}
            >
              Contact
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-[#0A0A0A] transition-colors hover:border-[#0B4DB8] hover:text-[#0B4DB8] md:hidden"
            >
              {menuOpen ? (
                <X className="h-4.5 w-4.5" aria-hidden="true" />
              ) : (
                <Menu className="h-4.5 w-4.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Floating Glass Dropdown */}
        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            className="mt-2 rounded-[24px] border border-black/10 bg-white/95 p-3 shadow-[0_20px_48px_-18px_rgba(11,77,184,0.25)] backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {HEADER_LINKS.map((item) => {
                const isActive =
                  pathname === "/" && activeSection === item.sectionId;
                return (
                  <li key={item.sectionId}>
                    <Link
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.sectionId)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-2.5 text-[15px] transition-colors ${
                        isActive
                          ? "bg-[#0B4DB8]/10 font-semibold text-[#0B4DB8]"
                          : "font-medium text-[#0A0A0A] hover:bg-black/4 hover:text-[#0B4DB8]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0B4DB8]" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-2.5 border-t border-black/8 pt-2.5">
              <Link
                href="/#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="inline-flex w-full items-center justify-center rounded-full bg-[#0B4DB8] px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#093D94]"
              >
                Contact
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
