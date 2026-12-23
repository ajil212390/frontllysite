import { ArrowUpRight, CheckCircle2, PackageCheck, ShieldCheck, Truck } from "lucide-react";
import { BrandMotionShowcase } from "@/components/ui/BrandMotionShowcase";

export function HeroDashboardMockup() {
  return (
    <div className="relative">
      {/* Ambient cyan/blue glow behind stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-[#0052FF]/30 via-[#00D4FF]/15 to-transparent blur-2xl"
      />

      {/* Main Dark Glass Dashboard Window */}
      <div
        aria-label="Frontlly operations command center preview"
        className="relative rounded-3xl border border-white/15 bg-[#081229]/90 p-5 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:p-6"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#00D4FF]" />
            <span className="ml-2 text-xs font-semibold tracking-wide text-slate-300">
              Frontlly Cloud Suite • v2.4
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-2.5 py-1 text-[11px] font-semibold text-[#7CE8FF]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00E5FF]" />
            All Systems Synced
          </span>
        </div>

        {/* KPI Cards */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>Active Fleet</span>
              <Truck className="h-3.5 w-3.5 text-[#00D4FF]" aria-hidden="true" />
            </div>
            <p className="mt-1.5 text-lg font-extrabold text-white sm:text-xl">
              18 / 20
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-emerald-400">
              94% on-route
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>B2B SKUs</span>
              <PackageCheck className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
            </div>
            <p className="mt-1.5 text-lg font-extrabold text-white sm:text-xl">
              4,820
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-sky-300">
              312 suppliers
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>Route Billing</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            </div>
            <p className="mt-1.5 text-lg font-extrabold text-white sm:text-xl">
              ₹6.4L
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-emerald-400">
              +18.4% wk
            </p>
          </div>
        </div>

        {/* SVG Area Sparkline Card */}
        <div className="mt-4 rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-white">
                Order &amp; Invoice Throughput
              </p>
              <p className="text-[11px] text-slate-400">
                Real-time telemetry across ProductFinder &amp; Van Sales
              </p>
            </div>
            <span className="rounded-lg bg-[#0052FF]/30 px-2.5 py-1 text-[11px] font-semibold text-sky-200">
              Last 7 Days
            </span>
          </div>

          <svg
            viewBox="0 0 420 110"
            className="mt-3 h-24 w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#0052FF" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="lineStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="55%" stopColor="#00D4FF" />
                <stop offset="100%" stopColor="#67E8F9" />
              </linearGradient>
            </defs>
            <path
              d="M0 86 C45 78, 70 52, 115 58 C160 64, 185 32, 230 38 C275 44, 305 18, 355 24 C385 28, 405 14, 420 10 L420 110 L0 110 Z"
              fill="url(#areaFill)"
            />
            <path
              d="M0 86 C45 78, 70 52, 115 58 C160 64, 185 32, 230 38 C275 44, 305 18, 355 24 C385 28, 405 14, 420 10"
              fill="none"
              stroke="url(#lineStroke)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="230" cy="38" r="4.5" fill="#00D4FF" />
            <circle cx="355" cy="24" r="4.5" fill="#67E8F9" />
            <circle cx="420" cy="10" r="5" fill="#FFFFFF" stroke="#00D4FF" strokeWidth="2.5" />
          </svg>
        </div>

        {/* Bottom feed */}
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs text-slate-200">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00D4FF]" aria-hidden="true" />
            <span>Van #04 Stock Reconciled</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs text-slate-200">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
            <span>19 B2B Commitments Logged</span>
          </div>
        </div>
      </div>

      {/* Floating Brand Motion Card anchored bottom-right on desktop */}
      <div className="mt-4 sm:absolute sm:-right-4 sm:-bottom-6 sm:mt-0 sm:w-48">
        <BrandMotionShowcase />
      </div>
    </div>
  );
}
