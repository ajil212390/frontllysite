import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
}: PageSeoOptions): Metadata {
  const canonical = `${SITE_CONFIG.url}${path}`;
  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${title} | ${SITE_CONFIG.shortName}`,
      description,
      url: canonical,
      siteName: SITE_CONFIG.companyName,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: `${SITE_CONFIG.url}/images/og-cover.png`,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.companyName} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_CONFIG.shortName}`,
      description,
      images: [`${SITE_CONFIG.url}/images/og-cover.png`],
    },
  };
}
