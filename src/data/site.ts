export const SITE_CONFIG = {
  companyName: "Frontlly Infotech Private Limited",
  shortName: "Frontlly Infotech",
  tagline: "Smart Software for Modern Businesses",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.frontllyinfotech.com",
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
  // PLACEHOLDER CONTACT DETAILS — update before production launch
  email: "info@frontllyinfotech.com",
  careersEmail: "careers@frontllyinfotech.com",
  phone: "+91 XXXXX XXXXX",
  whatsappNumber: "919876543210", // Digits only, country code included (placeholder)
  whatsappPrefill:
    "Hello Frontlly Infotech team, I would like to learn more about your software solutions.",
  address: {
    line1: "[Building / Suite Number, Business Park]",
    line2: "Thrissur, Kerala 680001, India",
    short: "Thrissur, Kerala, India",
    hours: "Monday – Saturday, 9:30 AM – 6:30 PM IST",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/frontlly-infotech-placeholder",
    instagram: "https://www.instagram.com/frontllyinfotech_placeholder",
    github: "https://github.com/frontlly-infotech-placeholder",
  },
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Solutions", href: "/solutions" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
] as const;

// PLACEHOLDER TRUST STATS — replace numbers with verified company metrics
export const TRUST_STATS = [
  { label: "Years of Experience", value: 6, suffix: "+" },
  { label: "Businesses Served", value: 45, suffix: "+" },
  { label: "Projects Delivered", value: 75, suffix: "+" },
  { label: "Client Satisfaction", value: 98, suffix: "%" },
] as const;

export const PRODUCTS_SUMMARY = [
  {
    id: "productfinder",
    name: "ProductFinder",
    badge: "B2B Product Discovery",
    href: "/products/productfinder",
    headline: "Discover, compare, and source B2B products faster.",
    description:
      "A multi-role B2B product discovery platform connecting buyers, suppliers, and distributors in one structured catalog with inquiry tracking.",
    benefits: [
      "Fast smart search & multi-attribute filtering across catalogs",
      "Role-based views for Admins, Buyers, Suppliers & Distributors",
      "End-to-end inquiry, commitment & analytics tracking",
    ],
    techNote: "Flutter mobile app + ASP.NET Core backend",
  },
  {
    id: "van-delivery-system",
    name: "Van Delivery & Sales System",
    badge: "Distribution & Route Operations",
    href: "/products/van-delivery-system",
    headline: "Run your routes, stock, and billing in one place.",
    description:
      "Built for wholesale distributors and FMCG teams to manage warehouse stock, van loading, route sales, billing vouchers, ledgers, and live tracking.",
    benefits: [
      "Main warehouse and per-van real-time inventory control",
      "Instant GST-ready billing, vouchers & receivables tracking",
      "Driver route allocation with live van location visibility",
    ],
    techNote: "Web operations console + mobile field billing",
  },
] as const;

export const WHY_CHOOSE_FRONTLLY = [
  {
    title: "Custom-Built for Your Workflow",
    description:
      "We tailor software around how your team actually operates rather than forcing rigid templates.",
    icon: "SlidersHorizontal",
  },
  {
    title: "End-to-End Ownership",
    description:
      "From discovery and UX design to API architecture, deployment, and maintenance under one roof.",
    icon: "Layers",
  },
  {
    title: "Fast, Predictable Delivery",
    description:
      "Clear milestones and weekly demos keep launches on schedule for growing businesses.",
    icon: "Zap",
  },
  {
    title: "Scalable Architecture",
    description:
      "Clean relational databases and resilient APIs built to handle higher SKU counts and daily invoices.",
    icon: "TrendingUp",
  },
  {
    title: "Local Support in Kerala",
    description:
      "Direct onboarding, training, and responsive support from our engineering team in Thrissur.",
    icon: "MapPin",
  },
  {
    title: "Secure Data Handling",
    description:
      "Role-based access control, encrypted transport, and disciplined backup practices protect business records.",
    icon: "ShieldCheck",
  },
] as const;

export const WORK_PROCESS = [
  {
    step: "01",
    title: "Discover",
    description:
      "We map your billing rules, stock movement, user roles, and daily bottlenecks with your team.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Clear screen flows, database models, and interactive prototypes before full engineering begins.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Iterative engineering across web, mobile, and backend APIs with thorough real-world testing.",
  },
  {
    step: "04",
    title: "Support",
    description:
      "Staff training, smooth rollout, ongoing updates, and dependable local support as you grow.",
  },
] as const;

export const INDUSTRIES = [
  {
    title: "Distribution & Wholesale",
    description:
      "Multi-tier pricing, warehouse transfers, credit limits, and party ledger management.",
    icon: "Boxes",
  },
  {
    title: "FMCG & Route Delivery",
    description:
      "Daily van loading sheets, beat-wise route billing, returns, and live vehicle tracking.",
    icon: "Truck",
  },
  {
    title: "Retail & Billing",
    description:
      "Fast counter invoicing, barcode-friendly catalogs, vouchers, and daily cash reconciliation.",
    icon: "Receipt",
  },
  {
    title: "Manufacturing",
    description:
      "Raw material tracking, finished goods dispatch, supplier coordination, and batch records.",
    icon: "Factory",
  },
  {
    title: "B2B Trade",
    description:
      "Digital product discovery, verified supplier directories, quotes, and order commitments.",
    icon: "Handshake",
  },
] as const;

// PLACEHOLDER TESTIMONIALS — replace with verified client quotes
export const TESTIMONIALS = [
  {
    quote:
      "Moving our daily route billing and van stock to Frontlly's Van Delivery & Sales System cut end-of-day reconciliation from two hours to ten minutes.",
    name: "[Client Name 1 — Placeholder]",
    role: "Managing Partner",
    company: "[Kerala FMCG Distributors Pvt. Ltd.]",
  },
  {
    quote:
      "ProductFinder gave our buyers and suppliers a clean, searchable catalog. Inquiries that used to get lost on chat are now tracked in one dashboard.",
    name: "[Client Name 2 — Placeholder]",
    role: "Operations Director",
    company: "[Malabar Trade Supply Co.]",
  },
  {
    quote:
      "What sets Frontlly Infotech apart is practical thinking and local accountability. They understood our wholesale ledger rules from day one.",
    name: "[Client Name 3 — Placeholder]",
    role: "Founder",
    company: "[Thrissur Hardware & Agencies]",
  },
] as const;

export const TEAM_MEMBERS = [
  {
    name: "[Founder / Managing Director]",
    role: "Founder & Chief Architect",
    bio: "Leads product strategy, system architecture, and enterprise client partnerships in Kerala.",
    initials: "FA",
  },
  {
    name: "[Engineering Lead]",
    role: "Head of Backend & Cloud",
    bio: "Specializes in ASP.NET Core, Django, PostgreSQL, and SQL Server performance.",
    initials: "EL",
  },
  {
    name: "[Mobile Lead]",
    role: "Lead Flutter Developer",
    bio: "Designs fast, offline-friendly mobile experiences for field sales and B2B discovery.",
    initials: "ML",
  },
  {
    name: "[Product & QA Lead]",
    role: "Product Design & Delivery",
    bio: "Ensures intuitive workflows, clean UI standards, and reliable client onboarding.",
    initials: "PQ",
  },
] as const;

export const OPEN_POSITIONS = [
  {
    id: "software-developer",
    title: "Software Developer",
    type: "Full-time",
    location: "Thrissur, Kerala (On-site / Hybrid)",
    experience: "1–3 Years",
    summary:
      "Build reliable business modules across web frontends and relational backends for custom client deployments.",
    skills: ["TypeScript / React", "REST APIs", "SQL", "Git"],
  },
  {
    id: "flutter-developer",
    title: "Flutter Developer",
    type: "Full-time",
    location: "Thrissur, Kerala (On-site / Hybrid)",
    experience: "1–3 Years",
    summary:
      "Develop smooth cross-platform mobile apps for ProductFinder and field van sales billing workflows.",
    skills: ["Flutter & Dart", "State Management", "REST Integration", "Offline Storage"],
  },
  {
    id: "backend-developer",
    title: "Backend Developer",
    type: "Full-time",
    location: "Thrissur, Kerala (On-site / Hybrid)",
    experience: "2–4 Years",
    summary:
      "Architect scalable APIs, role-based permissions, and ledger/inventory logic using ASP.NET Core or Django.",
    skills: ["ASP.NET Core or Django", "PostgreSQL / SQL Server", "API Security", "Performance"],
  },
  {
    id: "software-intern",
    title: "Software Engineering Intern",
    type: "Internship (3–6 Months)",
    location: "Thrissur, Kerala (On-site)",
    experience: "Final Year / Fresh Graduate",
    summary:
      "Work alongside senior engineers on live B2B products, testing, UI components, and database queries.",
    skills: ["Programming Fundamentals", "HTML/CSS/JS or Python/C#", "Eagerness to Learn"],
  },
] as const;

export const CONTACT_FAQS = [
  {
    q: "How quickly can we schedule a live demo of ProductFinder or Van Delivery & Sales System?",
    a: "Usually within 1–2 business days. Submit the contact form or message us on WhatsApp, and our Thrissur team will arrange an online or in-person walkthrough.",
  },
  {
    q: "Can both products be customized to match our GST billing, pricing tiers, or ERP setup?",
    a: "Yes. Both flagship platforms are engineered for configuration and custom extensions, including custom voucher formats, role permissions, and third-party integrations.",
  },
  {
    q: "Do you work with businesses outside Thrissur and Kerala?",
    a: "While we are headquartered in Thrissur with strong local on-site support across Kerala, we serve growing businesses across India and overseas.",
  },
  {
    q: "What tech stack do you use for custom software projects?",
    a: "Depending on your requirements, we build with Flutter, React/Next.js, ASP.NET Core, Django, PostgreSQL, and Microsoft SQL Server.",
  },
] as const;
