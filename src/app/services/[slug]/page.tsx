import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import {
  LEGACY_SERVICE_SLUG_MAP,
  SERVICES,
  SITE_INFO,
  type ServiceSlug,
} from "@/data/siteData";
import { ServiceDetailClient } from "@/components/pages/ServiceDetailClient";
import { buildRouteMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resolvedSlug = LEGACY_SERVICE_SLUG_MAP[slug] ?? slug;
  const service = SERVICES.find((s) => s.slug === resolvedSlug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return buildRouteMetadata({
    title: `${service.title} in Dubai & UAE`,
    description: `${service.summary} Serving Dubai & All Over UAE. WhatsApp +971 52 709 1100.`,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (LEGACY_SERVICE_SLUG_MAP[slug]) {
    redirect(`/services/${LEGACY_SERVICE_SLUG_MAP[slug]}`);
  }

  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3003";
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    url: `${siteOrigin}/services/${service.slug}`,
    serviceType: service.title,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: SITE_INFO.name,
      telephone: SITE_INFO.phoneSchema,
      url: siteOrigin,
    },
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "City", name: "Sharjah" },
      { "@type": "City", name: "Abu Dhabi" },
      { "@type": "City", name: "Ajman" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
  };

  const serviceFaqJsonLd =
    service.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: service.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: `${faq.leadAnswer} ${faq.details}`,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      {serviceFaqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceFaqJsonLd) }}
        />
      )}
      <ServiceDetailClient slug={service.slug as ServiceSlug} />
    </>
  );
}
