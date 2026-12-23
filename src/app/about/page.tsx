import { Compass, Eye, HeartHandshake, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { SITE_CONFIG, TEAM_MEMBERS } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { BrandMotionShowcase } from "@/components/ui/BrandMotionShowcase";

export const metadata = buildPageMetadata({
  title: "About Us — Thrissur Software Engineering Team",
  description:
    "Founded in Thrissur, Kerala, Frontlly Infotech Private Limited builds practical, scalable business software for growing enterprises.",
  path: "/about",
});

const CORE_VALUES = [
  {
    title: "Quality",
    description:
      "Clean code, dependable relational databases, and thorough testing before anything reaches your team.",
    icon: Sparkles,
  },
  {
    title: "Clarity",
    description:
      "Simple, jargon-free screens and transparent pricing and timelines from day one.",
    icon: Eye,
  },
  {
    title: "Ownership",
    description:
      "We stand behind every release with direct accountability and proactive maintenance.",
    icon: ShieldCheck,
  },
  {
    title: "Partnership",
    description:
      "Long-term relationships with Kerala and Indian businesses—growing our software as you expand.",
    icon: HeartHandshake,
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <section className="hero-aurora bg-grid-dark py-16 text-white lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-xs font-semibold text-sky-200">
                Thrissur, Kerala, India
              </span>
              <h1 className="mt-4 max-w-3xl text-4xl font-extrabold text-white sm:text-5xl">
                Practical Software Engineering{" "}
                <span className="text-brand-gradient">
                  Built Around Real Businesses
                </span>
              </h1>
              <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
                Frontlly Infotech Private Limited was founded in Thrissur with a
                straightforward mission: give small and mid-sized enterprises
                the same operational clarity and software reliability enjoyed by
                large corporations.
              </p>
            </div>
            <div className="lg:col-span-4">
              <BrandMotionShowcase />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold tracking-wider text-[#0052FF] uppercase">
              Our Story
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-[#071126]">
              Born in Kerala, Built for Scale
            </h2>
            <p className="mt-4 text-base text-[#4E5D78]">
              Many growing distributors, wholesalers, and B2B traders struggle
              between rigid off-the-shelf tools and fragile spreadsheets. We
              started Frontlly Infotech in Thrissur to bridge that gap.
            </p>
            <p className="mt-4 text-base text-[#4E5D78]">
              By working closely with real business owners, accountants, and
              field sales teams, we shaped our flagship platforms—ProductFinder
              and Van Delivery &amp; Sales System—alongside custom software
              engagements built to last.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-6">
            <div className="card-bento p-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#0052FF] to-[#00C6FF] text-white">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#071126]">
                Our Mission
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4E5D78]">
                Empower growing businesses with intuitive, reliable software
                that simplifies discovery, inventory, billing, and daily
                decisions.
              </p>
            </div>

            <div className="card-bento p-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#0052FF] to-[#00C6FF] text-white">
                <Eye className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#071126]">
                Our Vision
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4E5D78]">
                To be the most trusted business software partner for ambitious
                enterprises across Kerala and India.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200/80 bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="text-3xl font-extrabold text-[#071126]">Core Values</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="card-bento bg-slate-50/70 p-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0052FF]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#071126]">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4E5D78]">{v.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold tracking-wider text-[#0052FF] uppercase">
            Leadership &amp; Engineering
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-[#071126]">
            Meet the Team
          </h2>
          <p className="mt-2 text-sm text-[#4E5D78]">
            Placeholder team profiles below—replace names, roles, and portraits
            with your team photos before launch.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member) => (
            <article key={member.role} className="card-bento p-6">
              <div
                aria-hidden="true"
                className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0052FF] to-[#00C6FF] text-lg font-extrabold text-white shadow-sm"
              >
                {member.initials}
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#071126]">
                {member.name}
              </h3>
              <p className="text-xs font-semibold text-[#0052FF]">
                {member.role}
              </p>
              <p className="mt-2.5 text-sm text-[#4E5D78]">{member.bio}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-200/80 bg-white py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-extrabold text-[#071126]">
                Our Thrissur Office
              </h2>
              <p className="mt-3 flex items-start gap-2.5 text-sm text-[#4E5D78]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0052FF]" aria-hidden="true" />
                <span>
                  {SITE_CONFIG.address.line1}
                  <br />
                  {SITE_CONFIG.address.line2}
                </span>
              </p>
              <p className="mt-3 text-sm text-[#4E5D78]">
                Office Hours: {SITE_CONFIG.address.hours}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div
                role="region"
                aria-label="Map placeholder for Thrissur office location"
                className="flex h-64 flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 p-6 text-center"
              >
                <MapPin className="h-8 w-8 text-[#0052FF]" aria-hidden="true" />
                <p className="mt-3 text-sm font-bold text-[#071126]">
                  Interactive Google Maps Embed Placeholder
                </p>
                <p className="mt-1 max-w-md text-xs text-[#4E5D78]">
                  Replace this box with an embedded Google Maps iframe pointing
                  to Frontlly Infotech Private Limited, Thrissur, Kerala.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
