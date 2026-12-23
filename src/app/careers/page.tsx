import Link from "next/link";
import { ArrowRight, Briefcase, GraduationCap, Heart, Laptop, MapPin, Users } from "lucide-react";
import { OPEN_POSITIONS, SITE_CONFIG } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Careers — Join Frontlly Infotech in Thrissur",
  description:
    "Explore software developer, Flutter developer, backend developer, and internship opportunities at Frontlly Infotech Private Limited in Thrissur, Kerala.",
  path: "/careers",
});

const CULTURE_BENEFITS = [
  {
    title: "Real Product Ownership",
    desc: "Work directly on live B2B platforms used every day by distribution and trade teams.",
    icon: Laptop,
  },
  {
    title: "Mentorship & Growth",
    desc: "Collaborate closely with senior architects across Flutter, ASP.NET Core, Django, and SQL.",
    icon: GraduationCap,
  },
  {
    title: "Supportive Thrissur Base",
    desc: "Build meaningful enterprise software without leaving Kerala or enduring long metro commutes.",
    icon: Heart,
  },
  {
    title: "Collaborative Culture",
    desc: "Clear specifications, respectful code reviews, and healthy work-life balance.",
    icon: Users,
  },
] as const;

export default function CareersPage() {
  return (
    <>
      <section className="hero-aurora bg-grid-dark py-16 text-white lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-xs font-semibold text-sky-200">
            Careers at Frontlly
          </span>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold text-white sm:text-5xl">
            Build Software That{" "}
            <span className="text-brand-gradient">Businesses Rely On</span>{" "}
            Every Day
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            Join our engineering team in Thrissur, Kerala. We value thoughtful
            problem-solvers who care about clean architecture and practical
            user experience.
          </p>
        </div>
      </section>

      <section className="border-b border-slate-200/80 bg-white py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="text-2xl font-extrabold text-[#071126] sm:text-3xl">
            Why Work With Us
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CULTURE_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card-bento bg-slate-50/70 p-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0052FF]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#071126]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4E5D78]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold tracking-wider text-[#0052FF] uppercase">
              Open Roles (Placeholders)
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-[#071126]">
              Current Opportunities
            </h2>
          </div>
          <p className="text-sm text-[#4E5D78]">
            Or send your CV directly to{" "}
            <a
              href={`mailto:${SITE_CONFIG.careersEmail}`}
              className="font-semibold text-[#0052FF] hover:underline"
            >
              {SITE_CONFIG.careersEmail}
            </a>
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {OPEN_POSITIONS.map((role) => (
            <article key={role.id} className="card-bento flex flex-col justify-between p-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0052FF]">
                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                    {role.type}
                  </span>
                  <span className="text-xs font-medium text-[#4E5D78]">
                    {role.experience}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-[#071126]">
                  {role.title}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[#4E5D78]">
                  <MapPin className="h-3.5 w-3.5 text-[#0052FF]" aria-hidden="true" />
                  {role.location}
                </p>

                <p className="mt-3 text-sm text-[#4E5D78]">{role.summary}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {role.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-[#071126]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-4 border-t border-slate-100 pt-5">
                <Link
                  href={`/contact?interest=Other&role=${encodeURIComponent(role.title)}`}
                  className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
                >
                  Apply Now
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={`mailto:${SITE_CONFIG.careersEmail}?subject=${encodeURIComponent(
                    `Application: ${role.title}`
                  )}`}
                  className="text-xs font-semibold text-[#4E5D78] hover:text-[#071126]"
                >
                  Apply via Email
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
