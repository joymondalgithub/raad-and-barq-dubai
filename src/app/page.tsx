import type { Metadata } from "next";
import { ALL_FAQS } from "@/data/siteData";
import { HomePageClient } from "@/components/pages/HomePageClient";
import { buildRouteMetadata } from "@/lib/seo";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: ALL_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: `${faq.leadAnswer} ${faq.details}`,
    },
  })),
};

export const metadata: Metadata = buildRouteMetadata({
  absoluteTitle:
    "Raad & Barq Technical Services L.L.C | Partitions, Loft Beds & Maintenance — Dubai & All Over UAE",
  description:
    "Partitions, loft beds, carpentry, fit-outs, AC, plumbing, electrical, painting & flat maintenance across Dubai & UAE. Call 0527091100.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HomePageClient />
    </>
  );
}
