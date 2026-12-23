"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function HomeContactBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSending(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          message,
          website,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok) {
        setError(data.error || "Please check your details and try again.");
        return;
      }

      setSubmittedMessage(
        data.message ||
          "Thank you for reaching out. Our team will get back to you within 1 business day."
      );
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setWebsite("");
    } catch {
      setError("Network error. Please try again or email us directly.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative z-10 scroll-mt-20 overflow-hidden border-y border-black/8 bg-white/94 py-16 shadow-[0_24px_60px_-36px_rgba(11,77,184,0.12)] backdrop-blur-[2px] sm:py-28"
    >
      {/* Subtle bottom-right accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-gradient-to-tl from-[#0B4DB8]/10 via-[#E63946]/6 to-transparent blur-3xl"
      />

      <div className="mx-auto max-w-[1320px] px-5 sm:px-10">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* LEFT: Editorial Heading + Contact Details */}
          <div
            className={`transition-all duration-700 ease-out lg:col-span-5 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <span className="inline-flex items-center gap-2 text-[11.5px] font-bold tracking-[0.2em] text-[#0B4DB8] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E63946]" />
              Get In Touch
            </span>

            <h2 className="mt-4 font-[family-name:var(--font-plus-jakarta)] text-[44px] leading-[0.95] tracking-[-0.04em] sm:text-[72px]">
              <span className="block font-bold text-[#0A0A0A]">Let&apos;s</span>
              <span className="block font-light text-[#0B4DB8]">Connect</span>
            </h2>

            <div className="mt-6 flex items-center gap-1.5">
              <div className="h-[2px] w-14 bg-[#0B4DB8]" />
              <div className="h-[2px] w-6 bg-[#E63946]" />
            </div>

            <p className="mt-6 max-w-md text-[15.5px] leading-[1.78] text-[#4A5568]">
              Have a mobile app, website, or custom software idea in mind? Send
              us a short note and our team in{" "}
              <strong className="font-semibold text-[#0A0A0A]">
                Thrissur, Kerala
              </strong>{" "}
              will reply within one business day.
            </p>

            <div className="mt-9 border-t border-[#0A0A0A] divide-y divide-black/10">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-[#F8FAFF]/60"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#0B4DB8]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-bold tracking-[0.16em] text-[#64748B] uppercase">
                      Email
                    </p>
                    <p className="truncate text-[15.5px] font-semibold text-[#0A0A0A] transition-colors group-hover:text-[#0B4DB8]">
                      {SITE_CONFIG.email}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[#94A3B8] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#0B4DB8]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-[#F8FAFF]/60"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#E63946]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-bold tracking-[0.16em] text-[#64748B] uppercase">
                      Phone
                    </p>
                    <p className="text-[15.5px] font-semibold text-[#0A0A0A] transition-colors group-hover:text-[#0B4DB8]">
                      {SITE_CONFIG.phone}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[#94A3B8] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#0B4DB8]"
                  aria-hidden="true"
                />
              </a>

              <div className="flex items-center gap-4 py-4">
                <MapPin
                  className="h-4 w-4 shrink-0 text-[#0B4DB8]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[10.5px] font-bold tracking-[0.16em] text-[#64748B] uppercase">
                    Location
                  </p>
                  <p className="text-[15px] font-semibold text-[#0A0A0A]">
                    {SITE_CONFIG.address.short}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 py-4">
                <Clock
                  className="h-4 w-4 shrink-0 text-[#475569]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[10.5px] font-bold tracking-[0.16em] text-[#64748B] uppercase">
                    Working Hours
                  </p>
                  <p className="text-[14px] font-medium text-[#334155]">
                    {SITE_CONFIG.address.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 py-4">
                <Globe
                  className="h-4 w-4 shrink-0 text-[#0B4DB8]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[10.5px] font-bold tracking-[0.16em] text-[#64748B] uppercase">
                    Website
                  </p>
                  <p className="text-[14px] font-medium text-[#334155]">
                    www.frontllyinfotech.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Architectural Contact Form Card */}
          <div
            className={`transition-all delay-150 duration-700 ease-out lg:col-span-7 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <div className="relative overflow-hidden rounded-[20px] border border-black/10 bg-white p-5 shadow-[0_24px_54px_-32px_rgba(11,77,184,0.18)] sm:p-10">
              {/* Crisp Top Gradient Bar */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#E63946] via-[#0B4DB8] to-[#1D63D8]"
              />

              {submittedMessage ? (
                <div className="relative z-10 flex min-h-[400px] flex-col items-center justify-center py-10 text-center">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B4DB8]/10 text-[#0B4DB8]">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold tracking-[-0.03em] text-[#0A0A0A]">
                    Message{" "}
                    <span className="font-light text-[#0B4DB8]">Sent</span>
                  </h3>
                  <p className="mt-3 max-w-md text-[15px] leading-[1.7] text-[#4A5568]">
                    {submittedMessage}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedMessage(null)}
                    className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0B4DB8] px-7 py-3 text-[13.5px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(11,77,184,0.65)] transition-all hover:bg-[#093D94]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <div className="relative z-10">
                  <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-[#0B4DB8] uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E63946]" />
                    Start a Conversation
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-[28px] leading-tight font-bold tracking-[-0.03em] text-[#0A0A0A] sm:text-[34px]">
                    Tell us about your{" "}
                    <span className="font-light text-[#0B4DB8]">project</span>
                  </h3>

                  <form onSubmit={handleSubmit} className="mt-8 space-y-7">
                    {/* Honeypot */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="contact-website">Website</label>
                      <input
                        id="contact-website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>

                    <div className="grid gap-7 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="home-contact-name"
                          className="mb-1 block text-[10.5px] font-bold tracking-[0.16em] text-[#64748B] uppercase"
                        >
                          Full Name
                        </label>
                        <input
                          id="home-contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full border-b border-black/15 bg-transparent py-2.5 text-[15px] text-[#0A0A0A] placeholder-[#94A3B8] outline-none transition-colors focus:border-[#0B4DB8]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="home-contact-phone"
                          className="mb-1 block text-[10.5px] font-bold tracking-[0.16em] text-[#64748B] uppercase"
                        >
                          Phone / WhatsApp
                        </label>
                        <input
                          id="home-contact-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full border-b border-black/15 bg-transparent py-2.5 text-[15px] text-[#0A0A0A] placeholder-[#94A3B8] outline-none transition-colors focus:border-[#0B4DB8]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="home-contact-email"
                        className="mb-1 block text-[10.5px] font-bold tracking-[0.16em] text-[#64748B] uppercase"
                      >
                        Email Address
                      </label>
                      <input
                        id="home-contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full border-b border-black/15 bg-transparent py-2.5 text-[15px] text-[#0A0A0A] placeholder-[#94A3B8] outline-none transition-colors focus:border-[#0B4DB8]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="home-contact-message"
                        className="mb-1 block text-[10.5px] font-bold tracking-[0.16em] text-[#64748B] uppercase"
                      >
                        Project Details
                      </label>
                      <textarea
                        id="home-contact-message"
                        rows={4}
                        required
                        minLength={10}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share a quick overview of your idea, goals, or timeline..."
                        className="w-full resize-none border-b border-black/15 bg-transparent py-2.5 text-[15px] leading-[1.65] text-[#0A0A0A] placeholder-[#94A3B8] outline-none transition-colors focus:border-[#0B4DB8]"
                      />
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="rounded-lg border border-[#E63946]/25 bg-[#E63946]/8 px-4 py-2.5 text-[13px] font-medium text-[#B91C1C]"
                      >
                        {error}
                      </p>
                    )}

                    <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-black/8 pt-6 sm:flex-row sm:items-center">
                      <p className="text-[12.5px] text-[#64748B]">
                        We usually respond within 24 hours.
                      </p>
                      <button
                        type="submit"
                        disabled={sending}
                        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0B4DB8] px-8 py-3.5 text-[14px] font-semibold text-white transition-all hover:bg-[#093D94] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                      >
                        {sending ? "Sending..." : "Send Message"}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
