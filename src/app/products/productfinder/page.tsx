import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { ProductFinderMockups } from "@/components/mockups/ProductFinderMockups";
import { FadeUp } from "@/components/ui/FadeUp";

export const metadata = buildPageMetadata({
  title: "ProductFinder — B2B Product Discovery Platform",
  description:
    "ProductFinder connects buyers, suppliers, and distributors with smart catalog search, role-based access, inquiry tracking, and analytics.",
  path: "/products/productfinder",
});

const FEATURES = [
  {
    title: "Smart Search & Filtering",
    description:
      "Search thousands of SKUs instantly by category, specification, brand, MOQ, or supplier location.",
    icon: Search,
  },
  {
    title: "Product Catalog Management",
    description:
      "Structured pricing tiers, specifications, images, and availability managed cleanly in one catalog.",
    icon: ClipboardCheck,
  },
  {
    title: "Supplier & Company Views",
    description:
      "Dedicated company profiles help buyers evaluate verified suppliers and compare offerings quickly.",
    icon: Building2,
  },
  {
    title: "Role-Based Access Control",
    description:
      "Tailored permissions and workspaces for Admins, Buyers, Suppliers, and regional distributors.",
    icon: ShieldCheck,
  },
  {
    title: "Inquiries & Commitments",
    description:
      "Track every product inquiry, quote response, and order commitment without losing threads in chat.",
    icon: Users,
  },
  {
    title: "Analytics Dashboard",
    description:
      "See top-searched categories, inquiry conversion rates, and active supplier responsiveness.",
    icon: BarChart3,
  },
] as const;

const AUDIENCES = [
  {
    role: "Buyers",
    desc: "Compare verified suppliers, check specs and minimum quantities, and send structured inquiries in seconds.",
  },
  {
    role: "Suppliers",
    desc: "Showcase full product catalogs, respond to qualified B2B leads, and convert inquiries to commitments.",
  },
  {
    role: "Distributors",
    desc: "Bridge manufacturers and regional retailers with transparent catalog visibility and territory pricing.",
  },
  {
    role: "Administrators",
    desc: "Approve companies, govern role permissions, moderate listings, and monitor platform activity.",
  },
] as const;

const BENEFITS = [
  "Eliminates scattered PDFs and manual price-sheet sharing",
  "Reduces quote turnaround time between buyers and suppliers",
  "Built with a fast Flutter mobile app and resilient ASP.NET Core backend",
  "Scales smoothly as your product catalog and partner network grow",
] as const;

export default function ProductFinderPage() {
  return (
    <>
      <section className="hero-aurora bg-grid-dark py-16 text-white lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-xs font-semibold text-sky-200">
              Flutter Mobile App + ASP.NET Core Backend
            </span>
            <h1 className="mt-4 text-4xl leading-tight font-extrabold text-white sm:text-5xl">
              ProductFinder:{" "}
              <span className="text-brand-gradient">
                Discover, Compare &amp; Source
              </span>{" "}
              Products Faster.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              A multi-role B2B product discovery platform connecting buyers and
              suppliers in one structured catalog—with inquiry tracking,
              commitments, and actionable analytics.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact?interest=ProductFinder"
                className="btn-primary inline-flex items-center gap-2 px-6 py-3.5 text-base"
              >
                Request a Demo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] px-6 py-3.5 text-base font-semibold text-white hover:border-[#00D4FF]/60 hover:bg-white/10"
              >
                All Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-20">
        <FadeUp>
          <div className="mb-10 max-w-2xl">
            <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold tracking-wider text-[#0052FF] uppercase">
              Web &amp; Mobile Experience
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#071126]">
              Mobile App &amp; Web Admin Dashboard
            </h2>
            <p className="mt-2 text-base text-[#4E5D78]">
              Field buyers browse on mobile while administrators manage
              approvals, suppliers, and insights from the web console.
            </p>
          </div>
        </FadeUp>
        <ProductFinderMockups />
      </section>

      <section className="border-y border-slate-200/80 bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="text-3xl font-extrabold text-[#071126]">
            Core Capabilities
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="card-bento bg-slate-50/70 p-7">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#0052FF] to-[#00C6FF] text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#071126]">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4E5D78]">{f.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-extrabold text-[#071126]">
              Who ProductFinder Is Built For
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {AUDIENCES.map((a) => (
                <div key={a.role} className="card-bento p-6">
                  <h3 className="text-lg font-bold text-[#071126]">{a.role}</h3>
                  <p className="mt-2 text-sm text-[#4E5D78]">{a.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-aurora rounded-3xl border border-white/10 p-8 text-white shadow-xl lg:col-span-5">
            <h2 className="text-2xl font-extrabold text-white">
              Business Benefits
            </h2>
            <ul className="mt-6 space-y-4">
              {BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-slate-200">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#00D4FF]"
                    aria-hidden="true"
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-white/10 pt-6">
              <Link
                href="/contact?interest=ProductFinder"
                className="btn-primary inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 text-base"
              >
                Request a Demo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
