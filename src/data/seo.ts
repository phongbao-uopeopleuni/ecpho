import { business } from './business';

export const defaultSEO = {
  title: "EC Phở | Vietnamese Restaurant in Greenville, NC",
  description: "Visit EC Phở Vietnamese Noodle House at 109 Greenville Blvd SE in Greenville, NC. Explore our menu of phở, bánh mì and rice plates, check hours or order online.",

  // ── Reference data (not rendered by SEOHead.tsx) ──────────────
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: business.canonicalBaseUrl,
    site_name: business.brandName,
    images: [
      {
        url: `${business.canonicalBaseUrl}/images/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: `${business.name}`,
      },
    ],
  },
  twitter: {
    // Update handle when official X/Twitter account is created
    handle: '@ecphognc',
    site: '@ecphognc',
    cardType: 'summary_large_image',
  },

  keywords: [
    "Vietnamese restaurant Greenville NC",
    "pho Greenville NC",
    "authentic Vietnamese food Greenville NC",
    "banh mi Greenville NC",
    "bun bo hue Greenville NC",
    "Vietnamese noodle house Greenville NC",
    "Vietnamese restaurant near ECU",
    "best pho Greenville NC",
  ]
};
