import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

const SERVICE_LINKS = [
  { label: "App Development", href: "/#services" },
  { label: "Web Development", href: "/#services" },
  { label: "Software Development", href: "/#services" },
] as const;

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-black/10 bg-white/96 text-[#0A0A0A] backdrop-blur-sm">
      <div className="mx-auto max-w-[1320px] px-5 pt-14 pb-10 sm:px-10 sm:pt-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label={`${SITE_CONFIG.companyName} Home`}
              className="inline-flex items-center gap-3"
            >
              <span className="relative block h-11 w-[58px] shrink-0">
                <Image
                  src="/images/logo/frontlly-header-logo.png"
                  alt="Frontlly Infotech"
                  fill
                  sizes="58px"
                  className="object-contain object-left"
                />
              </span>
              <span className="font-[family-name:var(--font-plus-jakarta)] text-[18px] font-bold tracking-[-0.02em] text-[#0A0A0A]">
                Frontlly{" "}
                <span className="font-light text-[#0B4DB8]">Infotech</span>
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-[14px] leading-[1.7] text-[#475569]">
              Practical App, Web, and custom Software Engineering built for
              growing businesses from Thrissur, Kerala.
            </p>

            <div className="mt-5 flex items-center gap-1.5">
              <div className="h-[2px] w-10 bg-[#0B4DB8]" />
              <div className="h-[2px] w-5 bg-[#E63946]" />
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold tracking-[0.18em] text-[#0A0A0A] uppercase">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#475569]">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#0B4DB8]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold tracking-[0.18em] text-[#0A0A0A] uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#475569]">
              {SERVICE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#0B4DB8]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold tracking-[0.18em] text-[#0A0A0A] uppercase">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-[14px] text-[#475569]">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#0B4DB8]" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="truncate transition-colors hover:text-[#0B4DB8]"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#E63946]" aria-hidden="true" />
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="transition-colors hover:text-[#0B4DB8]"
                >
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0B4DB8]" aria-hidden="true" />
                <span>{SITE_CONFIG.address.short}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-black/10 pt-6 text-[12.5px] text-[#64748B] sm:flex-row sm:items-center sm:pr-44">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.companyName}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#0A0A0A]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-[#0A0A0A]"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
