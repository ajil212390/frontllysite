import Image from "next/image";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { HeroTower } from "@/components/ui/HeroTower";
import { SwissReveal, SwissRule } from "@/components/ui/SwissReveal";
import { OurServicesShowcase } from "@/components/sections/OurServicesShowcase";
import { AboutSection } from "@/components/sections/AboutSection";
import { HomeContactBand } from "@/components/sections/HomeContactBand";

export const metadata = buildPageMetadata({
  title: "App, Web & Software Development",
  description:
    "Frontlly Infotech Private Limited is a software startup in Thrissur, Kerala specializing in App Development, Web Development, and custom Software Development.",
  path: "/",
});

export default function HomePage() {
  return (
    <div className="relative text-[#0A0A0A]">
      {/* 1. HOME / HERO */}
      <section id="home" className="relative min-h-[calc(100svh-72px)] scroll-mt-20 overflow-hidden bg-transparent">
        <HeroTower />

        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-68px)] max-w-[1320px] flex-col justify-center px-5 py-8 sm:px-10 sm:py-12">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Giant Headline + Coral Accent + Action Row */}
            <div className="lg:col-span-7">
              <SwissReveal>
                <span className="mb-4 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#0B4DB8] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E63946]" />
                  Software Engineering Studio
                </span>

                <h1 className="font-[family-name:var(--font-plus-jakarta)] text-[46px] leading-[0.98] tracking-[-0.035em] sm:text-[74px] lg:text-[92px]">
                  <span className="inline-flex items-baseline font-bold text-[#0A0A0A]">
                    <span className="sr-only">F</span>
                    <span className="relative -mr-[0.12em] inline-block h-[0.96em] w-[1.22em] shrink-0 translate-y-[0.06em] align-baseline">
                      <Image
                        src="/images/logo/frontlly-f-inline.png"
                        alt=""
                        fill
                        priority
                        sizes="(max-width: 640px) 72px, 120px"
                        className="object-contain object-bottom"
                      />
                    </span>
                    <span>rontlly</span>
                  </span>
                  <span className="block font-light text-[#0B4DB8]">
                    Infotech
                  </span>
                </h1>
              </SwissReveal>

              <SwissReveal delay={140}>
                <div className="mt-6 flex items-center gap-1.5">
                  <div className="h-[2.5px] w-12 bg-[#E63946]" />
                  <div className="h-[2.5px] w-6 bg-[#0B4DB8]/45" />
                </div>

                <p className="mt-5 max-w-md text-[15px] leading-[1.7] text-[#334155] sm:text-[16px]">
                  We build fast mobile apps, modern web platforms, and scalable
                  custom software designed around real business workflows.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0B4DB8] px-7 py-3 text-[13.5px] font-semibold text-white shadow-[0_12px_26px_-10px_rgba(11,77,184,0.65)] transition-all hover:bg-[#093D94]"
                  >
                    Start a Project
                  </Link>
                  <Link
                    href="/#services"
                    className="inline-flex items-center gap-2 rounded-full border border-[#0B4DB8]/25 bg-white/80 px-6 py-3 text-[13.5px] font-semibold text-[#0A0A0A] backdrop-blur-sm transition-all hover:border-[#0B4DB8] hover:bg-[#F0F5FF] hover:text-[#0B4DB8]"
                  >
                    Explore Services
                  </Link>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] font-semibold tracking-[0.04em] text-[#475569]">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E63946]" />
                    App Development
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0B4DB8]" />
                    Web Development
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E63946]" />
                    Custom Software
                  </span>
                </div>
              </SwissReveal>
            </div>

            {/* Right Framed Tagline */}
            <div className="lg:col-span-5 lg:justify-self-end">
              <SwissReveal delay={180} className="max-w-[380px] lg:text-right">
                <SwissRule className="mb-5 w-32 sm:mb-7 sm:w-44 lg:ml-auto" delay={240} />
                <p className="font-[family-name:var(--font-plus-jakarta)] text-[26px] leading-[1.16] font-bold tracking-[-0.03em] text-[#0A0A0A] sm:text-[36px]">
                  Crafting Digital
                  <br />
                  Products{" "}
                  <span className="font-light text-[#0B4DB8]">That Scale</span>
                </p>
                <p className="mt-3 text-[13.5px] font-medium text-[#52525B] sm:text-[14px]">
                  App, Web &amp; Custom Software Engineering.
                </p>
                <div className="mt-5 flex items-center gap-1.5 sm:mt-7 lg:justify-end">
                  <div className="h-[1.5px] w-8 bg-[#E63946]" />
                  <SwissRule className="w-32 sm:w-44" delay={340} />
                </div>
              </SwissReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR SERVICES */}
      <OurServicesShowcase />

      {/* Open gap revealing fixed architectural background */}
      <div aria-hidden="true" className="h-14 sm:h-24" />

      {/* 3. ABOUT */}
      <AboutSection />

      {/* Open gap revealing fixed architectural background */}
      <div aria-hidden="true" className="h-14 sm:h-24" />

      {/* 4. CONTACT */}
      <HomeContactBand />

      {/* Open gap revealing fixed architectural background */}
      <div aria-hidden="true" className="h-10 sm:h-16" />
    </div>
  );
}
