"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { SITE_INFO } from "@/data/siteData";
import { getUiStrings } from "@/data/uiStrings";
import { useLanguage } from "@/context/LanguageContext";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProjectsGalleryClient } from "@/components/ProjectsGalleryClient";
import { BeforeAfterReservation } from "@/components/BeforeAfterReservation";

export function ProjectsPageClient() {
  const { language } = useLanguage();
  const ui = getUiStrings(language);

  return (
    <>
      <section className="bg-navy py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs items={[{ label: ui.nav.projects }]} variant="dark" />
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-gold hover:text-gold"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </div>
          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {SITE_INFO.licenseBadge}
          </span>
          <h1 className="mt-4 max-w-3xl font-heading text-[34px] leading-[1.15] tracking-[-0.015em] text-white sm:text-[42px] lg:text-[48px] lg:leading-[1.14]">
            {ui.projects.pageTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.6] text-on-dark-muted sm:text-base sm:leading-[1.6]">
            {ui.projects.pageSubtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <ProjectsGalleryClient />
      </section>

      <section className="border-t border-border-warm bg-surface py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-hover">
              See the Transformation of Our Technical Projects
            </span>
            <h2 className="mt-1.5 font-heading text-[28px] leading-[1.2] text-ink sm:text-[34px]">
              BEFORE &amp; AFTER
            </h2>
          </div>
          <BeforeAfterReservation />

          <div className="mx-auto mt-10 flex max-w-4xl flex-col items-start justify-between gap-4 rounded-xl bg-navy p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="font-heading text-2xl font-bold text-white">
                {ui.projects.ctaTitle}
              </h3>
              <p className="mt-1 text-sm text-on-dark-muted">
                {ui.projects.ctaBody}
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-bold text-white hover:bg-gold-hover"
            >
              <span>{ui.nav.cta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
