"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Globe,
  Hammer,
  MapPin,
  Phone,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { SITE_INFO, SITE_MEDIA } from "@/data/siteData";
import { getUiStrings } from "@/data/uiStrings";
import { useLanguage } from "@/context/LanguageContext";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ManagedMediaImage } from "@/components/ManagedMediaImage";

const PILLAR_ICONS = [Hammer, ShieldCheck, Globe, Award] as const;

export function AboutPageClient() {
  const { language } = useLanguage();
  const ui = getUiStrings(language);

  return (
    <>
      <section className="bg-navy py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: ui.nav.about }]} variant="dark" />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {SITE_INFO.licenseBadge}
          </span>
          <h1 className="mt-4 max-w-3xl font-heading text-[34px] leading-[1.15] tracking-[-0.015em] text-white sm:text-[42px] lg:text-[48px] lg:leading-[1.14]">
            {ui.aboutPage.heroTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.6] text-on-dark-muted sm:text-base sm:leading-[1.6]">
            {ui.aboutPage.heroSubtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-border-warm bg-surface shadow-sm lg:col-span-6">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#111922]">
              <ManagedMediaImage
                image={SITE_MEDIA.aboutTeamBanner}
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="border-t border-border-warm bg-white p-4 text-ink">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-hover">
                <UserCheck className="h-4 w-4" aria-hidden="true" />
                <span>{ui.aboutPage.execLabel}</span>
              </div>
              <p className="mt-1 font-heading text-xl font-bold text-ink">
                {SITE_INFO.leaderName} — {SITE_INFO.leaderTitle}
              </p>
              <p className="mt-0.5 text-xs text-ink-muted">
                {ui.aboutPage.execNote}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
              {ui.aboutPage.whoEyebrow}
            </span>
            <h2 className="mt-2 font-heading text-[28px] leading-[1.2] text-ink sm:text-[34px] lg:text-[38px]">
              {ui.aboutPage.whoHeading}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-ink-muted sm:text-base sm:leading-[1.65]">
              {ui.aboutPage.whoP1}
            </p>
            <p className="mt-4 text-[15px] leading-[1.65] text-ink-muted sm:text-base sm:leading-[1.65]">
              {ui.aboutPage.whoP2}
            </p>

            <div className="mt-6 rounded-xl border border-border-warm bg-surface p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-gold-hover">
                {ui.aboutPage.cardTitle}
              </p>
              <dl className="mt-3 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-ink-muted">
                    {ui.aboutPage.licenseLabel}
                  </dt>
                  <dd className="font-heading text-lg font-bold text-ink">
                    {SITE_INFO.name}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">
                    {ui.aboutPage.leaderLabel}
                  </dt>
                  <dd className="font-heading text-lg font-bold text-ink">
                    {SITE_INFO.taglineShort}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">
                    {ui.aboutPage.phoneLabel}
                  </dt>
                  <dd className="font-semibold text-navy">
                    <a href={SITE_INFO.phoneHref}>
                      {SITE_INFO.phoneDisplay} ({SITE_INFO.phoneLocal})
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">
                    {ui.aboutPage.emailLabel}
                  </dt>
                  <dd className="font-semibold text-navy">
                    <a href={SITE_INFO.secondaryPhoneHref}>
                      {SITE_INFO.secondaryPhoneDisplay} ({SITE_INFO.secondaryPhoneLocal})
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">
                    {ui.aboutPage.officeLabel}
                  </dt>
                  <dd className="text-xs font-medium text-ink">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-hover" aria-hidden="true" />
                      <span>{SITE_INFO.serviceCoverage}</span>
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">
                    {ui.aboutPage.hoursLabel}
                  </dt>
                  <dd className="text-xs font-medium text-ink">
                    {`${SITE_INFO.hours.weekdaysLabel}: ${SITE_INFO.hours.weekdaysHours}`}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border-warm bg-surface py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
              {ui.aboutPage.standardsEyebrow}
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold text-ink sm:text-4xl">
              {ui.aboutPage.standardsHeading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {ui.aboutPage.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-border-warm bg-cream/40 p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-2xl font-bold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="rounded-2xl bg-navy p-8 text-white sm:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold">
                <Globe className="h-4 w-4" aria-hidden="true" />
                {SITE_INFO.freeEstimatesOffer} • {SITE_INFO.serviceCoverage}
              </span>
              <h2 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
                {ui.aboutPage.bilingualHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-on-dark-muted sm:text-base">
                {ui.aboutPage.bilingualBody}
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-2 text-xs text-white sm:grid-cols-2 sm:text-sm">
                {ui.aboutPage.bilingualBullets.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-gold" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-gold px-5 py-3.5 text-sm font-bold text-white hover:bg-gold-hover"
              >
                <span>{ui.aboutPage.scheduleBtn}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:border-gold"
              >
                <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
