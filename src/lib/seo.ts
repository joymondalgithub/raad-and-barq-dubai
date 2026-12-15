import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";

export const SITE_ORIGIN =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://raad-and-barq-technical-services-llc.com";

export const HERO_OG_IMAGE_PATH =
  "/images/Home page/WhatsApp Image 2026-12-14 at 11.58.10 PM.jpeg";

export const HERO_OG_IMAGE_URL = `${SITE_ORIGIN}/images/Home%20page/WhatsApp%20Image%202026-12-14%20at%2011.58.10%20PM.jpeg`;

export const HERO_OG_IMAGE_ALT =
  "Uniformed Raad & Barq Technical Services L.L.C. technicians building custom timber partition and loft bed framing in Dubai";

function clampDescription(text: string, maxLen = 158): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > 90 ? sliced.slice(0, lastSpace) : sliced).replace(/[.,;:–-]+$/, "")}.`;
}

export function buildRouteMetadata({
  title,
  absoluteTitle,
  description,
  path,
}: {
  title?: string;
  absoluteTitle?: string;
  description: string;
  path: string;
}): Metadata {
  const resolvedDesc = clampDescription(description, 158);
  const resolvedOgTitle =
    absoluteTitle ?? `${title ?? SITE_INFO.shortName} | Raad & Barq`;

  return {
    ...(absoluteTitle ? { title: { absolute: absoluteTitle } } : { title }),
    description: resolvedDesc,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_AE",
      siteName: SITE_INFO.name,
      url: path,
      title: resolvedOgTitle,
      description: resolvedDesc,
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
      title: resolvedOgTitle,
      description: resolvedDesc,
      images: [HERO_OG_IMAGE_PATH],
    },
  };
}
