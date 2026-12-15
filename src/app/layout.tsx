import type { Metadata } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { LanguageProvider } from "@/context/LanguageContext";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { ALL_22_SERVICES, BRAND_LOGO, SITE_INFO } from "@/data/siteData";
import {
  HERO_OG_IMAGE_ALT,
  HERO_OG_IMAGE_PATH,
  HERO_OG_IMAGE_URL,
  SITE_ORIGIN,
} from "@/lib/seo";

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  alternates: {
    canonical: "./",
  },
  icons: {
    icon: [
      { url: BRAND_LOGO.src, type: "image/png" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: [{ url: BRAND_LOGO.src, type: "image/png" }],
    apple: [{ url: BRAND_LOGO.src, type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
  },
  title: {
    default: `${SITE_INFO.name} | Partitions, Loft Beds & Maintenance — Dubai & All Over UAE`,
    template: "%s | Raad & Barq",
  },
  description:
    "Partitions, loft beds, carpentry, fit-outs, AC, plumbing, electrical, painting & flat maintenance across Dubai & UAE. Call +971 52 709 1100 / 054 762 0168.",
  openGraph: {
    type: "website",
    locale: "en_AE",
    siteName: SITE_INFO.name,
    title: `${SITE_INFO.name} | Partitions, Loft Beds & Maintenance — Dubai & All Over UAE`,
    description:
      "Partitions, loft beds, carpentry, fit-outs, AC, plumbing, electrical, painting & flat maintenance across Dubai & UAE. Call +971 52 709 1100 / 054 762 0168.",
    images: [
      {
        url: HERO_OG_IMAGE_PATH,
        width: 2048,
        height: 1152,
        alt: HERO_OG_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_INFO.name} | Dubai & All Over UAE`,
    description:
      "No-drill room partitions, loft beds, carpentry, painting, AC, plumbing & CCTV across Dubai & UAE. Call +971 52 709 1100 / 054 762 0168.",
    images: [HERO_OG_IMAGE_PATH],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
  "@id": `${SITE_ORIGIN}/#business`,
  name: SITE_INFO.name,
  alternateName: "RAAD & BARQ",
  url: SITE_ORIGIN,
  sameAs: [SITE_INFO.whatsappDirectUrl],
  logo: `${SITE_ORIGIN}${BRAND_LOGO.src}`,
  image: HERO_OG_IMAGE_URL,
  telephone: SITE_INFO.phoneSchema,
  description:
    "Raad & Barq Technical Services L.L.C — Partition Maker and Loft Bed Contractor in Dubai & All Over UAE delivering room partitions, door fit-outs, painting, MEP, CCTV & flat maintenance.",
  openingHours: "Sa-Th 08:00-20:00",
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: SITE_INFO.phoneSchema,
      contactType: "customer service",
      areaServed: "AE",
      availableLanguage: ["English", "Arabic"],
    },
    {
      "@type": "ContactPoint",
      telephone: "+971-54-762-0168",
      contactType: "technical support",
      areaServed: "AE",
    },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Saturday",
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
      ],
      opens: "08:00",
      closes: "20:00",
    },
  ],
  areaServed: [
    { "@type": "City", name: "Dubai" },
    { "@type": "City", name: "Sharjah" },
    { "@type": "City", name: "Abu Dhabi" },
    { "@type": "City", name: "Ajman" },
    { "@type": "City", name: "Ras Al Khaimah" },
    { "@type": "City", name: "Fujairah" },
    { "@type": "City", name: "Umm Al Quwain" },
    { "@type": "Country", name: "United Arab Emirates" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Technical Contracting & Partition Services",
    itemListElement: ALL_22_SERVICES.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service.name },
    })),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSerifDisplay.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink font-sans selection:bg-gold selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <ScrollProgressBar />
          <Navbar />
          <main className="flex-1 pb-20 lg:pb-0">{children}</main>
          <Footer />
          <WhatsAppWidget />
          <MobileStickyBar />
        </LanguageProvider>
      </body>
    </html>
  );
}
