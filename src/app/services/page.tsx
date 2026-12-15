import type { Metadata } from "next";
import { ServicesPageClient } from "@/components/pages/ServicesPageClient";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "28 Technical & Fit-Out Services Dubai & UAE",
  description:
    "Partitions, loft beds, wooden & steel doors, painting, wallpaper, AC ducting, electrical, water heaters, plumbing & CCTV across Dubai & all UAE.",
  path: "/services",
});

export default function ServicesPage() {
  return <ServicesPageClient />;
}
