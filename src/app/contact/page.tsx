import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/contact/ContactForm";
import { FaqAccordion } from "@/components/contact/FaqAccordion";

export const metadata = buildPageMetadata({
  title: "Contact Us — Book a Demo in Thrissur, Kerala",
  description:
    "Contact Frontlly Infotech Private Limited in Thrissur, Kerala to schedule a demo of ProductFinder, Van Delivery & Sales System, or custom software.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="hero-aurora bg-grid-dark py-16 text-white lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-xs font-semibold text-sky-200">
            Get in Touch
          </span>
          <h1 className="mt-4 max-w-2xl text-4xl font-extrabold text-white sm:text-5xl">
            Let&apos;s Talk About{" "}
            <span className="text-brand-gradient">Your Software Goals</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            Book a personalized demo of ProductFinder or Van Delivery &amp;
            Sales System, or reach out to discuss a custom project.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="card-bento p-8 text-sm text-[#4E5D78]">
                  Loading contact form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="card-bento p-7">
              <h2 className="text-xl font-extrabold text-[#071126]">
                Office &amp; Direct Contact
              </h2>
              <ul className="mt-5 space-y-4 text-sm text-[#4E5D78]">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0052FF]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#071126]">Address</p>
                    <p>
                      {SITE_CONFIG.address.line1}
                      <br />
                      {SITE_CONFIG.address.line2}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0052FF]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#071126]">Phone</p>
                    <p>{SITE_CONFIG.phone}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0052FF]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#071126]">Email</p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="font-medium text-[#0052FF] hover:underline"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0052FF]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#071126]">Office Hours</p>
                    <p>{SITE_CONFIG.address.hours}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div
              role="region"
              aria-label="Thrissur office map placeholder"
              className="flex h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center"
            >
              <MapPin className="h-7 w-7 text-[#0052FF]" aria-hidden="true" />
              <p className="mt-2 text-sm font-bold text-[#071126]">
                Thrissur Map Embed Placeholder
              </p>
              <p className="mt-1 text-xs text-[#4E5D78]">
                Embed your Google Maps iframe here before going live.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-slate-200/80 bg-white py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold tracking-wider text-[#0052FF] uppercase">
              FAQ
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-[#071126]">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="mt-8 max-w-3xl">
            <FaqAccordion />
          </div>
        </div>
      </section>
    </>
  );
}
