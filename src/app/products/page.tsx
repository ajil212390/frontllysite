import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PRODUCTS_SUMMARY } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { ProductsTabs } from "@/components/products/ProductsTabs";

export const metadata = buildPageMetadata({
  title: "Products — ProductFinder & Van Delivery System",
  description:
    "Explore Frontlly Infotech's two flagship platforms: ProductFinder for B2B product discovery and Van Delivery & Sales System for route distribution.",
  path: "/products",
});

export default function ProductsOverviewPage() {
  return (
    <>
      <section className="hero-aurora bg-grid-dark py-16 text-white lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-xs font-semibold text-sky-200">
            Our Software Suite
          </span>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold text-white sm:text-5xl">
            Practical Products Built for{" "}
            <span className="text-brand-gradient">Real Business Growth</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            Whether you are connecting buyers and suppliers or running daily
            delivery vans across Kerala, our platforms bring clarity to every
            transaction.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-16">
        <ProductsTabs />
      </section>

      <section className="border-t border-slate-200/80 bg-white py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="text-2xl font-extrabold text-[#071126] sm:text-3xl">
            Compare Both Platforms
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {PRODUCTS_SUMMARY.map((product) => (
              <div key={product.id} className="card-bento bg-slate-50/70 p-8">
                <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-0.5 text-xs font-bold text-[#0052FF]">
                  {product.badge}
                </span>
                <h3 className="mt-3 text-2xl font-bold text-[#071126]">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm text-[#4E5D78]">
                  {product.description}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {product.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2 text-sm font-medium text-[#071126]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0052FF]"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Link
                    href={product.href}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#0052FF] hover:underline"
                  >
                    View Full Product Details
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
