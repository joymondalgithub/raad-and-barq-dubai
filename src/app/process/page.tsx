import type { Metadata } from "next";
import { ALL_FAQS } from "@/data/siteData";
import { ProcessPageClient } from "@/components/pages/ProcessPageClient";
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
  title: "4-Step Work Process & FAQ Hub | Dubai & UAE",
  description:
    "How RAAD & BARQ executes no-drill partitions, loft beds, doors, painting, MEP & renovation in 4 clear steps. Read answers to 11 client FAQs.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ProcessPageClient />
    </>
  );
}
