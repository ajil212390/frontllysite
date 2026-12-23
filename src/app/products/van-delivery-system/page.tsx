import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CreditCard,
  MapPin,
  Receipt,
  Route,
  ShoppingCart,
  Shield,
  Truck,
  Warehouse,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { VanDeliveryDashboardMockup } from "@/components/mockups/VanDeliveryDashboardMockup";

export const metadata = buildPageMetadata({
  title: "Van Delivery & Sales System — Route Stock & Billing",
  description:
    "Manage warehouse inventory, van loading, route sales, billing vouchers, customer ledgers, receivables, and live van location tracking in one system.",
  path: "/products/van-delivery-system",
});

const FEATURES = [
  {
    title: "Company & Role Management",
    description:
      "Separate permissions for administrators, warehouse managers, accountants, and route drivers.",
    icon: Shield,
  },
  {
    title: "Driver & Route Allocation",
    description:
      "Assign beats, vehicle numbers, and daily customer visit sequences effortlessly.",
    icon: Route,
  },
  {
    title: "Warehouse & Van Inventory",
    description:
      "Track main warehouse stock alongside exact item balances loaded inside each delivery van.",
    icon: Warehouse,
  },
  {
    title: "Sales & Purchase Management",
    description:
      "Handle supplier purchases, stock inward entries, route sales, and stock returns cleanly.",
    icon: ShoppingCart,
  },
  {
    title: "Billing & Vouchers",
    description:
      "Generate fast route invoices, cash/credit bills, payment receipts, and credit notes.",
    icon: Receipt,
  },
  {
    title: "Customer & Supplier Ledgers",
    description:
      "Real-time party statements with automatic debit/credit posting from every voucher.",
    icon: BookOpen,
  },
  {
    title: "Outstanding Receivables",
    description:
      "Ageing summaries and route-wise collection sheets so pending dues never slip through.",
    icon: CreditCard,
  },
  {
    title: "Live Van Location Tracking",
    description:
      "Monitor active delivery vehicles in real time and verify beat check-ins from your office.",
    icon: MapPin,
  },
] as const;

const WORKFLOW_STEPS = [
  { step: "1", title: "Warehouse Stock", desc: "Verified stock in central godown" },
  { step: "2", title: "Loaded to Van", desc: "Route manifest & van stock issue" },
  { step: "3", title: "Route Sales", desc: "On-spot shop deliveries & returns" },
  { step: "4", title: "Billing", desc: "Instant invoices & receipt vouchers" },
  { step: "5", title: "Ledger & Reports", desc: "Auto-updated dues & daily P&L" },
] as const;

const BENEFITS = [
  "Stops stock leakage between warehouse dispatch and van return",
  "Cuts end-of-day cash and invoice reconciliation time dramatically",
  "Gives owners live visibility into route collections and outstanding dues",
  "Adaptable to FMCG, beverage, bakery, hardware, and wholesale distributors",
] as const;

export default function VanDeliverySystemPage() {
  return (
    <>
      <section className="hero-aurora bg-grid-dark py-16 text-white lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-xs font-semibold text-sky-200">
              Complete Van Sales &amp; Distribution Platform
            </span>
            <h1 className="mt-4 text-4xl leading-tight font-extrabold text-white sm:text-5xl">
              Van Delivery &amp; Sales System:{" "}
              <span className="text-brand-gradient">
                Routes, Stock &amp; Billing
              </span>{" "}
              in One Place.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Purpose-built for distributors and route-sales teams to control
              warehouse inventory, van loading, on-route billing, party ledgers,
              and live vehicle tracking without spreadsheets.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact?interest=Van%20Delivery%20%26%20Sales%20System"
                className="btn-primary inline-flex items-center gap-2 px-6 py-3.5 text-base"
              >
                Book a Demo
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

      <section className="border-b border-slate-200/80 bg-white py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="text-center">
            <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold tracking-wider text-[#0052FF] uppercase">
              End-to-End Flow
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#071126]">
              How Your Daily Route Operation Flows
            </h2>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-5">
            {WORKFLOW_STEPS.map((item, idx) => (
              <div
                key={item.title}
                className="card-bento relative bg-slate-50/70 p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#0052FF] to-[#00B4FF] text-xs font-extrabold text-white">
                    {item.step}
                  </span>
                  {idx < WORKFLOW_STEPS.length - 1 && (
                    <ArrowRight
                      className="hidden h-4 w-4 text-[#0052FF] md:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3 className="mt-4 text-base font-bold text-[#071126]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-[#4E5D78]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="mb-8 max-w-2xl">
          <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold tracking-wider text-[#0052FF] uppercase">
            Operations Console
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-[#071126]">
            Real-Time Route &amp; Ledger Visibility
          </h2>
        </div>
        <VanDeliveryDashboardMockup />
      </section>

      <section className="border-y border-slate-200/80 bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="text-3xl font-extrabold text-[#071126]">
            Everything Your Distribution Team Needs
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="card-bento bg-slate-50/70 p-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0052FF] to-[#00C6FF] text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#071126]">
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
        <div className="hero-aurora bg-grid-dark grid items-center gap-10 rounded-3xl border border-white/10 p-8 text-white shadow-2xl sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-300">
              <Truck className="h-4 w-4 text-[#00D4FF]" aria-hidden="true" />
              Operational Impact
            </div>
            <h2 className="mt-3 text-3xl font-extrabold text-white">
              Take Control of Every Van, Bill, and Rupee
            </h2>
            <ul className="mt-6 space-y-3">
              {BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]"
                    aria-hidden="true"
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
            <Link
              href="/contact?interest=Van%20Delivery%20%26%20Sales%20System"
              className="btn-primary inline-flex items-center gap-2 px-7 py-4 text-base"
            >
              Book a Demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <p className="text-xs text-slate-300">
              Includes live walkthrough tailored to your route count.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
