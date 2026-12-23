import type { Metadata } from "next";
import { Urbanist, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { GoogleAnalytics } from "@/components/layout/GoogleAnalytics";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { PageLoader } from "@/components/ui/PageLoader";
import { SITE_CONFIG } from "@/data/site";

const plusJakarta = Urbanist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.companyName} | Custom Accounting & Van Sales Software`,
    template: `%s | ${SITE_CONFIG.shortName}`,
  },
  description:
    "Frontlly Infotech Private Limited is a software startup in Thrissur, Kerala building customizable Accounting Software and Van Sales & Van Tracking Systems.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.companyName,
    images: [
      {
        url: "/images/og-cover.png",
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.companyName,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.companyName,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/images/Frontlly_Infotech_Blue_Ribbon_Logo.png`,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Thrissur",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    sameAs: [
      SITE_CONFIG.social.linkedin,
      SITE_CONFIG.social.instagram,
      SITE_CONFIG.social.github,
    ],
  };

  return (
    <html lang="en" className={`${plusJakarta.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-[#0A0A0A]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#2FD4F4] focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0A0A0A]"
        >
          Skip to main content
        </a>

        <PageLoader />
        <ScrollProgressBar />
        <Header />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />
        <WhatsAppButton />
        <GoogleAnalytics />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </body>
    </html>
  );
}
