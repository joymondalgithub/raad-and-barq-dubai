"use client";

import type { ProjectItem } from "@/data/siteData";
import { RecentProjectsSection } from "@/components/RecentProjectsSection";

interface ProjectsGalleryClientProps {
  defaultShowAllArchive?: boolean;
  initialProjects?: ProjectItem[];
  showFilters?: boolean;
}

export function ProjectsGalleryClient(_props: ProjectsGalleryClientProps) {
  void _props;
  return <RecentProjectsSection initialShowAll={true} />;
}
