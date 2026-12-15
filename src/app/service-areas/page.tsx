import type { Metadata } from "next";
import { ServiceAreasPageClient } from "@/components/pages/ServiceAreasPageClient";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Service Areas Across Dubai & All UAE Emirates",
  description:
    "Serving Dubai, Sharjah, Abu Dhabi, Ajman & all UAE Emirates for room partitions, loft beds, carpentry, painting, AC, electrical, plumbing & CCTV.",
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  return <ServiceAreasPageClient />;
}
