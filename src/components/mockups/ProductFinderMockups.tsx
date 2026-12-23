import { CheckCircle2, Filter, Search, Shield, Smartphone, Sparkles, TrendingUp } from "lucide-react";

export function ProductFinderMockups() {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-12">
      {/* Web Admin Console */}
      <div
        aria-label="ProductFinder web admin dashboard mockup"
        className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_24px_60px_-15px_rgba(7,17,38,0.12)] sm:p-6 lg:col-span-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#00D4FF] to-[#0052FF] text-white shadow-sm">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0052FF]">
                ASP.NET Core Admin Portal
              </p>
              <h3 className="text-base font-bold text-[#071126]">
                ProductFinder — Catalog &amp; Inquiry Pipeline
              </h3>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-[#071126]">
              Role: Super Admin
            </span>
            <span className="rounded-full bg-gradient-to-r from-[#0057FF] to-[#0099FF] px-3.5 py-1 text-xs font-semibold text-white">
              + New Product
            </span>
          </div>
        </div>

        {/* Search & Filter chips */}
        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200/90 bg-slate-50/80 p-3">
          <Search className="ml-1 h-4 w-4 text-[#4E5D78]" aria-hidden="true" />
          <span className="text-xs text-[#4E5D78]">
            Filter by SKU, category, supplier, or MOQ...
          </span>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-[#071126] shadow-2xs border border-slate-200/70">
              Verified Only
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg bg-[#071126] px-2.5 py-1 text-[11px] font-semibold text-white">
              <Filter className="h-3 w-3 text-[#00D4FF]" aria-hidden="true" />
              4 Active
            </span>
          </div>
        </div>

        {/* Table */}
        <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200/80">
          <div className="grid grid-cols-12 bg-[#050A18] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
            <span className="col-span-5">Product / SKU</span>
            <span className="col-span-3">Supplier</span>
            <span className="col-span-2">MOQ</span>
            <span className="col-span-2 text-right">Stage</span>
          </div>
          {[
            {
              sku: "Industrial Servo Valve SV-40",
              supplier: "Kochi Precision Ltd.",
              moq: "25 Units",
              status: "Committed",
              badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
            },
            {
              sku: "Food-Grade Poly Roll 400mm",
              supplier: "Malabar PolyPack",
              moq: "100 Rolls",
              status: "Quoted",
              badge: "bg-blue-50 text-[#0052FF] border-blue-200",
            },
            {
              sku: "Commercial LED Highbay 150W",
              supplier: "Apex Electrics India",
              moq: "50 Units",
              status: "Verified",
              badge: "bg-sky-50 text-sky-700 border-sky-200",
            },
          ].map((row) => (
            <div
              key={row.sku}
              className="grid grid-cols-12 items-center border-t border-slate-100 bg-white px-4 py-3 text-xs transition-colors hover:bg-slate-50/70"
            >
              <span className="col-span-5 font-semibold text-[#071126]">
                {row.sku}
              </span>
              <span className="col-span-3 text-[#4E5D78]">{row.supplier}</span>
              <span className="col-span-2 font-medium text-[#071126]">
                {row.moq}
              </span>
              <span className="col-span-2 text-right">
                <span
                  className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${row.badge}`}
                >
                  {row.status}
                </span>
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5">
            <p className="text-[#4E5D78]">Active Inquiries</p>
            <p className="mt-1 text-lg font-extrabold text-[#071126]">148</p>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5">
            <p className="text-[#4E5D78]">Conversion Rate</p>
            <p className="mt-1 flex items-center gap-1.5 text-lg font-extrabold text-[#071126]">
              34.8%
              <TrendingUp className="h-4 w-4 text-[#0052FF]" aria-hidden="true" />
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5">
            <p className="text-[#4E5D78]">Access Model</p>
            <p className="mt-1 flex items-center gap-1.5 text-lg font-extrabold text-[#071126]">
              RBAC
              <Shield className="h-4 w-4 text-[#00A3FF]" aria-hidden="true" />
            </p>
          </div>
        </div>
      </div>

      {/* Sleek iPhone-style Flutter Mobile Mockup */}
      <div
        aria-label="ProductFinder Flutter mobile app mockup"
        className="mx-auto w-full max-w-[295px] rounded-[40px] border-[5px] border-[#071126] bg-[#050A18] p-3 shadow-[0_30px_70px_-15px_rgba(0,60,180,0.35)] lg:col-span-4"
      >
        {/* Dynamic island notch */}
        <div className="mx-auto mb-2.5 h-4 w-20 rounded-full bg-black/80" />

        <div className="rounded-[28px] bg-[#F8FAFC] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#071126]">
              <Smartphone className="h-3.5 w-3.5 text-[#0052FF]" aria-hidden="true" />
              ProductFinder
            </span>
            <span className="rounded-full bg-gradient-to-r from-[#0052FF] to-[#00C6FF] px-2.5 py-0.5 text-[10px] font-bold text-white">
              Buyer
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-[#4E5D78] shadow-2xs">
            <Search className="h-3.5 w-3.5 text-[#0052FF]" aria-hidden="true" />
            <span>Search 4,800+ B2B SKUs...</span>
          </div>

          <div className="mt-3 space-y-2.5">
            {[
              {
                title: "Stainless Steel Pipe 304",
                meta: "3 Verified Suppliers • Thrissur",
              },
              {
                title: "Solar Inverter 5kVA Hybrid",
                meta: "Compare Specs & MOQ",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-3 shadow-2xs"
              >
                <p className="text-xs font-bold text-[#071126]">{item.title}</p>
                <p className="mt-0.5 text-[11px] text-[#4E5D78]">{item.meta}</p>
                <div className="mt-2.5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    Ready Stock
                  </span>
                  <span className="rounded-lg bg-[#0052FF] px-2.5 py-1 text-[10px] font-bold text-white">
                    Inquire
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded-2xl bg-gradient-to-br from-[#050A18] to-[#0A2563] p-3.5 text-white">
            <p className="text-[10px] font-semibold tracking-wider text-sky-300 uppercase">
              Active Commitment
            </p>
            <p className="mt-1 text-xs font-bold">
              Order #PF-2094 • 2 Supplier Quotes
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
