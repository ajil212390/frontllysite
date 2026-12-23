import { SITE_CONFIG } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description: `Terms and Conditions for ${SITE_CONFIG.companyName}.`,
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-[900px] px-6 py-16">
      <div className="card-bento p-8 sm:p-12">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0052FF]">
          Last updated: December 21, 2026 (Placeholder Legal Copy)
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-[#071126] sm:text-4xl">
          Terms &amp; Conditions
        </h1>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#4E5D78]">
          <div>
            <h2 className="text-lg font-bold text-[#071126]">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2">
              By accessing this website operated by {SITE_CONFIG.companyName},
              you agree to comply with these placeholder Terms &amp; Conditions
              and applicable laws in India.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#071126]">
              2. Intellectual Property
            </h2>
            <p className="mt-2">
              All trademarks, logos, product names (including ProductFinder and
              Van Delivery &amp; Sales System), layouts, and content on this site
              belong to {SITE_CONFIG.companyName} unless otherwise noted.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#071126]">
              3. Software Subscriptions &amp; Custom Agreements
            </h2>
            <p className="mt-2">
              [Placeholder] Commercial licensing, service-level commitments, and
              custom development deliverables are governed by separate written
              agreements signed between {SITE_CONFIG.companyName} and the
              client.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#071126]">
              4. Limitation of Liability
            </h2>
            <p className="mt-2">
              Information on this marketing site is provided for general
              informational purposes. {SITE_CONFIG.companyName} is not liable
              for indirect or consequential damages arising from website use.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#071126]">
              5. Governing Law
            </h2>
            <p className="mt-2">
              These terms are governed by the laws of India, with jurisdiction
              in Thrissur, Kerala.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
