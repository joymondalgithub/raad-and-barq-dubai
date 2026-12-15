import type { Language } from "@/context/LanguageContext";
import {
  ALL_FAQS,
  ARCHIVE_PROJECTS,
  PROCESS_STEPS,
  PROJECTS,
  SERVICE_AREAS,
  SERVICES,
  TRUST_HIGHLIGHTS,
} from "@/data/siteData";

export function getLocalizedSiteData(language: Language) {
  void language;
  return {
    trustHighlights: TRUST_HIGHLIGHTS,
    services: SERVICES,
    projects: PROJECTS,
    archiveProjects: ARCHIVE_PROJECTS,
    processSteps: PROCESS_STEPS,
    serviceAreas: SERVICE_AREAS,
    faqs: ALL_FAQS,
  };
}
