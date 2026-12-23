import { MapPin, Navigation, Receipt, Truck, Warehouse } from "lucide-react";

export function VanDeliveryDashboardMockup() {
  return (
    <div
      aria-label="Van Delivery and Sales System operations dashboard mockup"
      className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_24px_60px_-15px_rgba(7,17,38,0.12)] sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#00D4FF] to-[#0052FF] text-white">
            <Truck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0052FF]">
              Distribution Control Tower
            </p>
            <h3 className="text-lg font-bold text-[#071126]">
              Van Delivery &amp; Sales System — Live Route &amp; Ledger
            </h3>
          </div>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          12 Vans Active Now
        </span>
      </div>

      {/* KPI Strip */}
      <div className="mt-5 grid gap-4 sm:grid-cols-4">
        {[
          {
            label: "Warehouse Stock",
            value: "₹48.2L",
            sub: "1,240 SKUs ready",
            icon: Warehouse,
          },
          {
            label: "Loaded in Vans",
            value: "₹9.6L",
            sub: "12 route manifests",
            icon: Truck,
          },
          {
            label: "Route Billing",
            value: "₹4.18L",
            sub: "184 GST vouchers",
            icon: Receipt,
          },
          {
            label: "Collections",
            value: "₹3.45L",
            sub: "82% target met",
            icon: MapPin,
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#4E5D78]">
                  {kpi.label}
                </span>
                <Icon className="h-4 w-4 text-[#0052FF]" aria-hidden="true" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-[#071126]">
                {kpi.value}
              </p>
              <p className="mt-0.5 text-xs text-[#4E5D78]">{kpi.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Route Table + Live SVG Route Map */}
      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 lg:col-span-7">
          <div className="grid grid-cols-12 bg-[#050A18] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
            <span className="col-span-4">Van / Driver</span>
            <span className="col-span-3">Route Beat</span>
            <span className="col-span-3">Sales / Bills</span>
            <span className="col-span-2 text-right">Due</span>
          </div>
          {[
            {
              van: "KL-08-AZ-4410 • Arun",
              route: "Thrissur East",
              sales: "₹74,200 (28)",
              due: "₹12,500",
            },
            {
              van: "KL-08-BM-1922 • Kiran",
              route: "Chalakudy",
              sales: "₹61,850 (24)",
              due: "₹8,900",
            },
            {
              van: "KL-08-CT-8801 • Nishad",
              route: "Guruvayur",
              sales: "₹88,400 (33)",
              due: "₹15,100",
            },
          ].map((row) => (
            <div
              key={row.van}
              className="grid grid-cols-12 items-center border-t border-slate-100 bg-white px-4 py-3 text-xs hover:bg-slate-50/70"
            >
              <span className="col-span-4 font-semibold text-[#071126]">
                {row.van}
              </span>
              <span className="col-span-3 text-[#4E5D78]">{row.route}</span>
              <span className="col-span-3 font-medium text-[#071126]">
                {row.sales}
              </span>
              <span className="col-span-2 text-right font-bold text-[#0052FF]">
                {row.due}
              </span>
            </div>
          ))}
        </div>

        {/* Live GPS Route Visualization */}
        <div className="relative overflow-hidden rounded-2xl bg-[#050A18] p-5 text-white lg:col-span-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#00D4FF] uppercase">
              <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
              Live GPS Telemetry
            </span>
            <span className="text-[11px] text-slate-400">Beat #04</span>
          </div>

          <svg
            viewBox="0 0 300 90"
            className="my-3 h-20 w-full"
            aria-hidden="true"
          >
            <path
              d="M20 65 Q80 15, 145 45 T275 25"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="4"
              strokeDasharray="5 5"
            />
            <path
              d="M20 65 Q80 15, 145 45 T215 38"
              fill="none"
              stroke="#00D4FF"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="20" cy="65" r="6" fill="#0052FF" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="145" cy="45" r="5" fill="#00D4FF" />
            <circle cx="215" cy="38" r="7" fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="275" cy="25" r="5" fill="#475569" />
          </svg>

          <p className="text-xs font-semibold text-white">
            KL-08-AZ-4410 checked in at Ollur Market
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            Voucher #VDS-8921 posted to Party Ledger • Stock 38% left
          </p>
        </div>
      </div>
    </div>
  );
}
