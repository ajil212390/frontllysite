# Frontlly Infotech Private Limited — Corporate Marketing Website

Complete, responsive, multi-page marketing website for **Frontlly Infotech Private Limited** (Thrissur, Kerala, India), showcasing **ProductFinder**, **Van Delivery & Sales System**, and custom software solutions.

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Fonts:** Plus Jakarta Sans (headings) & Inter (body) via `next/font/google`

## Pages Included

1. `/` — Home (Hero + Dashboard Mockup, Trust Stats, Flagship Products, Why Frontlly, 4-Step Process, Industries, Testimonials Carousel, CTA)
2. `/products` — Products Overview (Interactive product tabs + comparison)
3. `/products/productfinder` — ProductFinder (Mobile + Admin mockups, features, roles, benefits)
4. `/products/van-delivery-system` — Van Delivery & Sales System (Workflow diagram, dashboard mockup, features, benefits)
5. `/solutions` — Custom Software, Web, Flutter Mobile, Django/ASP.NET Core APIs, ERP & Billing, PostgreSQL/SQL Server, Integration
6. `/about` — About Us (Story, Mission & Vision, Core Values, Team placeholders, Office map placeholder)
7. `/careers` — Careers (Culture, Open roles with pre-filled Apply links)
8. `/contact` — Contact (Validated demo/contact form with honeypot + `/api/contact`, address/hours, map placeholder, FAQ accordion)
9. `/privacy-policy` — Privacy Policy (placeholder)
10. `/terms-and-conditions` — Terms & Conditions (placeholder)

Plus `/sitemap.xml`, `/robots.txt`, and `POST /api/contact`.

---

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables (optional for GA4 and canonical URL)
cp .env.example .env.local

# 3. Start development server
npm run dev

# 4. Production build & start
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000).

---

## Content & Asset Checklist Before Going Live

Replace the following placeholder items with your official company assets and copy:

1. **Brand Logos (`public/images/`):**
   - Replace `public/images/Frontlly_Infotech_Logo.png` with your official white-wordmark dark-background logo export.
   - Replace `public/images/Frontlly_Infotech_Blue_Ribbon_Logo.png` with your official navy-wordmark light-background logo export.
   - Replace `public/images/og-cover.png` and `src/app/icon.svg` if you have a custom export of the standalone `"F"` mark.
2. **Company Details & Placeholders (`src/data/site.ts`):**
   - `SITE_CONFIG.phone` — replace `+91 XXXXX XXXXX`
   - `SITE_CONFIG.whatsappNumber` — replace `919876543210` with your real WhatsApp Business number (digits only with country code)
   - `SITE_CONFIG.address.line1` — replace `[Building / Suite Number, Business Park]`
   - `SITE_CONFIG.social` — update LinkedIn, Instagram, and GitHub URLs
   - `TRUST_STATS` — update Experience, Businesses Served, Projects Delivered, and Client Satisfaction figures
   - `TESTIMONIALS` — replace placeholder quotes, client names, and company names
   - `TEAM_MEMBERS` — replace names, bios, and add team portraits (`next/image` with WebP/PNG)
   - `OPEN_POSITIONS` — adjust active job openings and experience ranges
3. **Contact Form Delivery (`src/app/api/contact/route.ts`):**
   - Wire up your preferred email provider (Resend, Nodemailer/SMTP) or CRM webhook inside the `POST` handler.
4. **Google Maps Embeds (`src/app/about/page.tsx` and `src/app/contact/page.tsx`):**
   - Replace the dashed map placeholder boxes with your Google Maps `<iframe>` embed.
5. **Legal Pages (`src/app/privacy-policy/page.tsx` and `src/app/terms-and-conditions/page.tsx`):**
   - Review and replace placeholder legal clauses with counsel-approved text.
6. **Analytics & Domain (`.env.local`):**
   - Set `NEXT_PUBLIC_SITE_URL` to your live domain (used for Open Graph, canonical links, and `sitemap.xml`).
   - Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` to your real GA4 ID (e.g., `G-ABC123XYZ`).
