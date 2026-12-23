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
  { label: "Our Services", href: "/#services", sectionId: "services" },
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

  // Keep header frosted on scroll & track active section on homepage
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);

      if (pathname !== "/") return;

      // Near bottom of page -> highlight contact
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

  // Close mobile menu on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Scroll accurately to section when already on homepage
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: SectionId
  ) => {
    setMenuOpen(false);

    if (pathname !== "/") {
      return; // let Next.js Link navigate to /#section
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
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled || menuOpen
          ? "border-b border-black/8 bg-white/92 py-2.5 shadow-[0_6px_24px_-18px_rgba(11,77,184,0.22)] backdrop-blur-md"
          : "bg-transparent py-3 sm:py-3.5"
      }`}
    >
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 sm:px-10">
        {/* Left: Company Logo */}
        <Link
          href="/"
          onClick={(e) => handleNavClick(e, "home")}
          aria-label={`${SITE_CONFIG.companyName} Home`}
          className="group inline-flex shrink-0 items-center focus-visible:outline-[#0B4DB8]"
        >
          <span className="relative block h-11 w-[58px] shrink-0 transition-transform duration-200 group-hover:scale-[1.03] sm:h-12 sm:w-[64px]">
            <Image
              src="/images/logo/frontlly-header-logo.png"
              alt="Frontlly Infotech"
              fill
              sizes="64px"
              className="object-contain object-left"
              priority
            />
          </span>
        </Link>

        {/* Center: Clean navigation with live active underline */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-10 md:flex"
        >
          {HEADER_LINKS.map((item) => {
            const isActive =
              pathname === "/" && activeSection === item.sectionId;
            return (
              <Link
                key={item.sectionId}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.sectionId)}
                className={`relative py-1 text-[14px] tracking-tight transition-colors ${
                  isActive
                    ? "font-semibold text-[#0B4DB8]"
                    : "font-medium text-[#262626] hover:text-[#0B4DB8]"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#0B4DB8] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right: Contact Pill & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className={`hidden rounded-full px-7 py-2 text-[13px] font-semibold transition-all sm:inline-flex ${
              pathname === "/" && activeSection === "contact"
                ? "bg-[#093D94] text-white shadow-[0_8px_20px_-8px_rgba(11,77,184,0.75)] ring-2 ring-[#0B4DB8]/25"
                : "bg-[#0B4DB8] text-white hover:bg-[#093D94]"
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#0B4DB8]/20 bg-white/95 text-[#0A0A0A] shadow-xs transition-colors hover:border-[#0B4DB8] hover:text-[#0B4DB8] md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="mt-2.5 border-t border-black/8 bg-white/98 px-5 py-4 shadow-[0_18px_40px_-20px_rgba(11,77,184,0.22)] backdrop-blur-md md:hidden"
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
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[16px] transition-colors ${
                      isActive
                        ? "bg-[#0B4DB8]/8 font-semibold text-[#0B4DB8]"
                        : "font-medium text-[#0A0A0A] hover:bg-[#0B4DB8]/6 hover:text-[#0B4DB8]"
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
          <div className="mt-3.5 border-t border-black/8 pt-3.5">
            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="inline-flex w-full items-center justify-center rounded-full bg-[#0B4DB8] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(11,77,184,0.65)] transition-all hover:bg-[#093D94]"
            >
              Contact
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
