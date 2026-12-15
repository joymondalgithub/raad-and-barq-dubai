import type { Metadata } from "next";
import { AboutPageClient } from "@/components/pages/AboutPageClient";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "About Us | Partition Maker & Loft Bed Contractor",
  description:
    "About Raad & Barq Technical Services L.L.C: no-drill partitions, loft beds, carpentry, MEP, CCTV & flat renovation across Dubai & All Over UAE.",
  path: "/about",
});

export default function AboutPage() {
  return <AboutPageClient />;
}
