import { SITE_CONFIG } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.companyName}.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="mx-auto max-w-[900px] px-6 py-16">
      <div className="card-bento p-8 sm:p-12">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0052FF]">
          Last updated: December 21, 2026 (Placeholder Legal Copy)
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-[#071126] sm:text-4xl">
          Privacy Policy
        </h1>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#4E5D78]">
          <div>
            <h2 className="text-lg font-bold text-[#071126]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit a demo request, job application, or contact
              inquiry on {SITE_CONFIG.companyName}&apos;s website, we collect the
              name, company name, email address, phone number, and message you
              voluntarily provide.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#071126]">
              2. How We Use Information
            </h2>
            <p className="mt-2">
              We use submitted information strictly to respond to product
              inquiries, schedule demonstrations of ProductFinder or Van
              Delivery &amp; Sales System, evaluate career applications, and
              improve website performance. We do not sell personal data.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#071126]">
              3. Analytics &amp; Cookies
            </h2>
            <p className="mt-2">
              [Placeholder] If Google Analytics (GA4) is enabled, aggregated
              usage statistics such as page views and device categories may be
              processed to improve site usability.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#071126]">
              4. Data Security &amp; Retention
            </h2>
            <p className="mt-2">
              We apply reasonable administrative and technical safeguards to
              protect contact submissions and retain records only as long as
              needed for business communication or legal obligations.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#071126]">5. Contact</h2>
            <p className="mt-2">
              For privacy questions or deletion requests, email{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-[#0052FF] hover:underline"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
