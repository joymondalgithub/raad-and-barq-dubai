import type { Metadata } from "next";
import { SITE_INFO } from "@/data/siteData";

export const SITE_ORIGIN =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://raad-and-barq-technical-services-llc.com";

export const SHARE_BASE_URL = "https://raad-and-barq.netlify.app";

export const OG_PREVIEW_PATH = "/images/og-raad-barq-dark.png";

export const OG_PREVIEW_URL = `${SHARE_BASE_URL}${OG_PREVIEW_PATH}`;

export const OG_PREVIEW_ALT = "Raad & Barq Technical Services L.L.C Logo";

export const HERO_OG_IMAGE_URL = `${SITE_ORIGIN}/images/Home%20page/WhatsApp%20Image%202026-12-14%20at%2011.58.10%20PM.jpeg`;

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
  const resolvedOgUrl =
    path === "/" ? SHARE_BASE_URL : `${SHARE_BASE_URL}${path}`;

  return {
    ...(absoluteTitle ? { title: { absolute: absoluteTitle } } : { title }),
    description: resolvedDesc,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_AE",
      siteName: SITE_INFO.name,
      url: resolvedOgUrl,
      title: resolvedOgTitle,
      description: resolvedDesc,
      images: [
        {
          url: OG_PREVIEW_URL,
          width: 1200,
          height: 630,
          alt: OG_PREVIEW_ALT,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: resolvedDesc,
      images: [OG_PREVIEW_URL],
    },
  };
}
