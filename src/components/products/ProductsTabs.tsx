"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PRODUCTS_SUMMARY } from "@/data/site";
import { ProductFinderMockups } from "@/components/mockups/ProductFinderMockups";
import { VanDeliveryDashboardMockup } from "@/components/mockups/VanDeliveryDashboardMockup";

export function ProductsTabs() {
  const [activeId, setActiveId] = useState<string>(PRODUCTS_SUMMARY[0].id);

  const selected =
    PRODUCTS_SUMMARY.find((p) => p.id === activeId) ?? PRODUCTS_SUMMARY[0];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Flagship Products"
        className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-xs"
      >
        {PRODUCTS_SUMMARY.map((product) => {
          const isSelected = product.id === activeId;
          return (
            <button
              key={product.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(product.id)}
              className={`rounded-xl px-5 py-2.5 text-sm font-bold transition-all ${
                isSelected
                  ? "bg-gradient-to-r from-[#0052FF] to-[#0099FF] text-white shadow-sm"
                  : "text-[#4E5D78] hover:bg-slate-50 hover:text-[#071126]"
              }`}
            >
              {product.name}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="mt-8 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_24px_60px_-15px_rgba(7,17,38,0.1)] sm:p-10"
      >
        <div className="flex flex-col justify-between gap-6 border-b border-slate-100 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-[#0052FF]">
              {selected.badge}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#071126]">
              {selected.name}
            </h2>
            <p className="mt-2 text-base font-semibold text-[#0052FF]">
              {selected.headline}
            </p>
            <p className="mt-3 text-base text-[#4E5D78]">
              {selected.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href={selected.href}
              className="btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm"
            >
              Explore {selected.name}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={`/contact?interest=${encodeURIComponent(selected.name)}`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-bold text-[#071126] transition-colors hover:border-[#0052FF]"
            >
              Book a Demo
            </Link>
          </div>
        </div>

        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {selected.benefits.map((b) => (
            <li
              key={b}
              className="flex items-start gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-sm font-medium text-[#071126]"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#0052FF]"
                aria-hidden="true"
              />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          {selected.id === "productfinder" ? (
            <ProductFinderMockups />
          ) : (
            <VanDeliveryDashboardMockup />
          )}
        </div>
      </div>
    </div>
  );
}
