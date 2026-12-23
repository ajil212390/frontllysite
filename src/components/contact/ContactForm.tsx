"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, Send } from "lucide-react";

const PRODUCT_OPTIONS = [
  "ProductFinder",
  "Van Delivery & Sales System",
  "Custom Software",
  "Other",
] as const;

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function ContactForm() {
  const searchParams = useSearchParams();

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [product, setProduct] = useState<string>("ProductFinder");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverNote, setServerNote] = useState("");

  useEffect(() => {
    const interest = searchParams.get("interest");
    const role = searchParams.get("role");
    if (interest && PRODUCT_OPTIONS.includes(interest as (typeof PRODUCT_OPTIONS)[number])) {
      setProduct(interest);
    }
    if (role) {
      setProduct("Other");
      setMessage(`I would like to apply for the ${role} position.`);
    }
  }, [searchParams]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (phone.trim().length < 7) {
      next.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (message.trim().length < 10) {
      next.message = "Please enter a short message (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("idle");
    setServerNote("");

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          product,
          message: message.trim(),
          website,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setServerNote(data.error || "Unable to submit right now. Please try again.");
      } else {
        setStatus("success");
        setServerNote(
          data.message ||
            "Thank you! Our Thrissur team will reach out within one business day."
        );
        setName("");
        setCompany("");
        setEmail("");
        setPhone("");
        setMessage("");
      }
    } catch {
      setStatus("error");
      setServerNote("Network error while sending your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="card-bento p-6 sm:p-8"
      aria-label="Contact and Demo Request Form"
    >
      <h2 className="text-2xl font-extrabold text-[#071126]">
        Send Us a Message
      </h2>
      <p className="mt-1 text-sm text-[#4E5D78]">
        Request a live demo or tell us about your software requirements.
      </p>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-[#071126]"
          >
            Name <span className="text-[#0052FF]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-[#071126] placeholder:text-slate-400"
            placeholder="Your full name"
          />
          {errors.name && (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="block text-sm font-semibold text-[#071126]"
          >
            Company
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-[#071126] placeholder:text-slate-400"
            placeholder="Business or company name"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-[#071126]"
          >
            Email <span className="text-[#0052FF]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-[#071126] placeholder:text-slate-400"
            placeholder="you@company.com"
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-semibold text-[#071126]"
          >
            Phone <span className="text-[#0052FF]">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-[#071126] placeholder:text-slate-400"
            placeholder="+91 98XXX XXXXX"
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-product"
          className="block text-sm font-semibold text-[#071126]"
        >
          Interested Product
        </label>
        <select
          id="contact-product"
          name="product"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-[#071126]"
        >
          {PRODUCT_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-[#071126]"
        >
          Message <span className="text-[#0052FF]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-[#071126] placeholder:text-slate-400"
          placeholder="Tell us about your team size, routes, or project goals..."
        />
        {errors.message && (
          <p className="mt-1 text-xs font-medium text-red-700">{errors.message}</p>
        )}
      </div>

      {status === "success" && (
        <div
          role="status"
          aria-live="polite"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
          <span>{serverNote}</span>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-900"
        >
          {serverNote}
        </div>
      )}

      <div className="mt-6">
        <button
          type="submit"
          disabled={submitting}
          className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-base disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending...
            </>
          ) : (
            <>
              Send Message
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
