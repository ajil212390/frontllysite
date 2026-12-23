import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Database,
  Globe,
  PlugZap,
  ReceiptText,
  Server,
  Smartphone,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Solutions — Custom Software, Mobile, Web & APIs",
  description:
    "Custom software development in Thrissur, Kerala: Flutter mobile apps, web applications, Django & ASP.NET Core APIs, ERP/billing systems, PostgreSQL & SQL Server.",
  path: "/solutions",
});

const SOLUTIONS = [
  {
    title: "Custom Software Development",
    description:
      "Bespoke internal tools, operational portals, and workflow automation engineered around your exact business rules.",
    icon: Code2,
  },
  {
    title: "Web Applications",
    description:
      "Fast, responsive, role-based dashboards and customer portals designed for everyday clarity and speed.",
    icon: Globe,
  },
  {
    title: "Mobile Apps (Flutter)",
    description:
      "Smooth cross-platform Android and iOS apps from a single codebase—ideal for field sales, B2B buyers, and operations.",
    icon: Smartphone,
  },
  {
    title: "Backend APIs (Django & ASP.NET Core)",
    description:
      "Secure, well-documented REST APIs built with Python/Django and C#/ASP.NET Core for high reliability.",
    icon: Server,
  },
  {
    title: "ERP & Billing Solutions",
    description:
      "Inventory, GST invoicing, party ledgers, purchase orders, and financial reporting tailored to Indian businesses.",
    icon: ReceiptText,
  },
  {
    title: "Database Design (PostgreSQL & SQL Server)",
    description:
      "Clean relational schemas, indexing strategies, reporting views, and safe migration planning for growing data.",
    icon: Database,
  },
  {
    title: "System Integration",
    description:
      "Connect accounting software, payment gateways, SMS/WhatsApp alerts, and legacy tools into one unified flow.",
    icon: PlugZap,
  },
] as const;

export default function SolutionsPage() {
  return (
    <>
      <section className="hero-aurora bg-grid-dark py-16 text-white lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-xs font-semibold text-sky-200">
            Engineering Services
          </span>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold text-white sm:text-5xl">
            Custom Business Software{" "}
            <span className="text-brand-gradient">Engineered to Fit</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            Alongside our flagship products, Frontlly Infotech partners with
            growing companies to design, build, and maintain reliable software
            systems.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((sol) => {
            const Icon = sol.icon;
            return (
              <article key={sol.title} className="card-bento p-7">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0052FF] to-[#00C6FF] text-white shadow-sm">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-5 text-xl font-bold text-[#071126]">
                  {sol.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4E5D78]">
                  {sol.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="hero-aurora bg-grid-dark mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 p-8 text-white shadow-2xl sm:flex-row sm:items-center sm:p-12">
          <div>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              Have a custom software requirement?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              Tell us about your current workflow and goals—we will propose a
              clear, practical architecture and timeline.
            </p>
          </div>
          <Link
            href="/contact?interest=Custom%20Software"
            className="btn-primary inline-flex shrink-0 items-center gap-2 px-6 py-3.5 text-sm"
          >
            Discuss Your Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
