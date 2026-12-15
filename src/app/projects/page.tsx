import type { Metadata } from "next";
import { ProjectsPageClient } from "@/components/pages/ProjectsPageClient";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Recent Projects & Before / After Work | Dubai & UAE",
  description:
    "View real worksite photos, video walkthroughs, and Before & After transformations by RAAD & BARQ across Dubai & UAE. WhatsApp +971 52 709 1100.",
  path: "/projects",
});

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
