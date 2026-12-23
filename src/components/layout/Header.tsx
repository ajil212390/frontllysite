"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronRight, Menu, X } from "lucide-react";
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
          {/* Left: Clean Company Logo (no duplicate text) */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "home")}
            aria-label={`${SITE_CONFIG.companyName} Home`}
            className="group inline-flex shrink-0 items-center focus-visible:outline-[#0B4DB8]"
          >
            <span className="relative block h-9 w-[50px] shrink-0 transition-transform duration-200 group-hover:scale-[1.04]">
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

          {/* Mobile-only centered live section indicator — fills the middle cleanly */}
          {pathname === "/" && (
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.04] px-3 py-1 text-[12px] font-semibold tracking-tight text-[#334155] transition-colors md:hidden"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#0B4DB8]" />
              <span className="capitalize">
                {activeSection === "services"
                  ? "Services"
                  : activeSection === "about"
                    ? "About"
                    : activeSection === "contact"
                      ? "Contact"
                      : "Home"}
              </span>
            </button>
          )}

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

          {/* Right: Primary Contact Pill (mobile + desktop) & mobile menu toggle */}
          <div className="flex items-center gap-2">
            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className={`inline-flex rounded-full px-4 py-1.5 text-[12.5px] font-semibold text-white transition-all sm:px-5 sm:py-2 sm:text-[13px] ${
                pathname === "/" && activeSection === "contact"
                  ? "bg-[#093D94]"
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

        {/* Mobile Floating Dropdown — clean hairline list, no duplicate Contact button */}
        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            className="mt-2 overflow-hidden rounded-[22px] border border-black/10 bg-white/96 shadow-[0_18px_40px_-20px_rgba(10,15,28,0.18)] backdrop-blur-xl md:hidden"
          >
            <ul className="divide-y divide-black/6 px-2 py-1">
              {HEADER_LINKS.map((item) => {
                const isActive =
                  pathname === "/" && activeSection === item.sectionId;
                return (
                  <li key={item.sectionId}>
                    <Link
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.sectionId)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-3.5 text-[15.5px] transition-colors ${
                        isActive
                          ? "font-semibold text-[#0B4DB8]"
                          : "font-medium text-[#0A0A0A] hover:text-[#0B4DB8]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-opacity ${
                            isActive
                              ? "bg-[#0B4DB8] opacity-100"
                              : "bg-black/15 opacity-0"
                          }`}
                        />
                        {item.label}
                      </span>
                      <ChevronRight
                        className={`h-4 w-4 ${
                          isActive ? "text-[#0B4DB8]" : "text-[#94A3B8]"
                        }`}
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center justify-between border-t border-black/8 bg-[#F8FAFC] px-5 py-3 text-[12px] text-[#64748B]">
              <span className="font-medium text-[#334155]">
                {SITE_CONFIG.address.short}
              </span>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-[#0B4DB8]"
              >
                Email us
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
