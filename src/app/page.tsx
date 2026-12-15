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
  absoluteTitle: "Partitions, Loft Beds & Maintenance Dubai & UAE | RAAD & BARQ",
  description:
    "Room partitions without drilling, custom loft beds, carpentry, doors, painting, AC, plumbing & CCTV across Dubai & UAE. WhatsApp +971 52 709 1100.",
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
