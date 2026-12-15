"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Globe,
  Hammer,
  MapPin,
  Phone,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { buildWhatsAppHref, SITE_INFO, SITE_MEDIA } from "@/data/siteData";
import { getLocalizedSiteData } from "@/data/siteDataEs";
import { getUiStrings } from "@/data/uiStrings";
import { useLanguage } from "@/context/LanguageContext";
import { CountUpMetric, SectionReveal } from "@/components/SectionReveal";
import { ServicesInteractiveSection } from "@/components/ServicesInteractiveSection";
import { RecentProjectsSection } from "@/components/RecentProjectsSection";
import { BeforeAfterReservation } from "@/components/BeforeAfterReservation";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ManagedMediaImage } from "@/components/ManagedMediaImage";
import { ContactWorkspace } from "@/components/ContactWorkspace";

const PILLAR_ICONS = [Hammer, ShieldCheck, Globe, Award] as const;
const VALUE_CARD_ICONS = [ShieldCheck, WhatsAppIcon, Hammer, Globe] as const;

export function HomePageClient() {
  const { language } = useLanguage();
  const ui = getUiStrings(language);
  const {
    trustHighlights,
    processSteps,
    serviceAreas,
    faqs,
  } = getLocalizedSiteData(language);

  const [focusedAreaId, setFocusedAreaId] = useState<string>(
    serviceAreas[0]?.id ?? "dubai"
  );

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `/#${sectionId}`);
    }
  };

  const triggerCityEstimate = (cityLabel: string) => {
    window.dispatchEvent(
      new CustomEvent("sbr-prefill-city", { detail: cityLabel })
    );
    scrollToSection("contact");
  };

  const directContactCard = (
    <div className="rounded-2xl border border-[#18232E]/12 bg-[#FAF8F5] p-6 shadow-2xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-wider text-gold-hover">
          Direct WhatsApp &amp; Phone Dispatch
        </p>
        <span className="text-xs font-medium text-ink-muted">
          Dubai • Sharjah • Abu Dhabi • Ajman • All Over UAE
        </span>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#18232E]/12 bg-surface p-4 transition-all duration-200 hover:border-gold">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-hover">
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.contactPage.phoneTitle}</span>
          </div>
          <a
            href={SITE_INFO.phoneHref}
            className="mt-1.5 block font-heading text-xl font-bold text-ink hover:text-navy"
          >
            {SITE_INFO.phoneDisplay}
          </a>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <a
              href={buildWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#15803D] hover:text-navy"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>

        <div className="rounded-xl border border-[#18232E]/12 bg-surface p-4 transition-all duration-200 hover:border-gold">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-hover">
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.contactPage.emailsTitle}</span>
          </div>
          <a
            href={SITE_INFO.secondaryPhoneHref}
            className="mt-1.5 block font-heading text-xl font-bold text-ink hover:text-navy"
          >
            {SITE_INFO.secondaryPhoneDisplay}
          </a>
          <p className="mt-1 text-xs text-ink-muted">
            On-call &amp; dispatch desk
          </p>
        </div>

        <div className="rounded-xl border border-[#18232E]/12 bg-surface p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-hover">
            <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.contactPage.leaderTitle}</span>
          </div>
          <p className="mt-1.5 font-heading text-lg font-bold text-ink">
            {SITE_INFO.name}
          </p>
          <p className="mt-0.5 text-xs font-semibold text-ink-muted">
            {SITE_INFO.taglineShort}
          </p>
        </div>

        <div className="rounded-xl border border-[#18232E]/12 bg-surface p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-hover">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.contactPage.hoursTitle}</span>
          </div>
          <p className="mt-1.5 text-xs font-bold text-ink">
            {`${SITE_INFO.hours.weekdaysLabel}: ${SITE_INFO.hours.weekdaysHours}`}
          </p>
          <p className="mt-0.5 text-xs text-ink-muted">
            {SITE_INFO.address.short}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* 1. #home — BALANCED ASYMMETRIC EDITORIAL HERO: CLEAN LEFT COPY, WELL-POSITIONED PHOTO */}
      <section
        id="home"
        className="relative scroll-mt-28 overflow-hidden border-b border-[#18232E]/12 bg-[#FAF8F5]"
      >
        {/* Subtle architectural warmth & drafting depth behind left copy */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_22%,rgba(184,155,103,0.12),transparent_48%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[46%] opacity-35 md:block"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(24,35,46,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,35,46,0.035) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
            maskImage:
              "linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 68%, transparent 100%)",
          }}
        />

        {/* Right-balanced desktop hero photography — crisp, unwashed clarity with left-edge scrim strictly confined behind text */}
        <div
          aria-hidden="true"
          className="hero-enter-media pointer-events-none absolute inset-y-0 right-0 hidden overflow-hidden md:block md:w-[61%] lg:w-[60%] xl:w-[59%]"
        >
          <ManagedMediaImage
            image={SITE_MEDIA.hero}
            priority
            sizes="(max-width: 1024px) 61vw, 59vw"
            className="h-full w-full object-cover object-[88%_18%]"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #FAF8F5 0%, rgba(250, 248, 245, 0.90) 8%, rgba(250, 248, 245, 0.36) 15%, rgba(250, 248, 245, 0) 22%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 sm:pb-10 sm:pt-7 lg:px-8 lg:pb-11 lg:pt-8">
          <div className="max-w-xl text-left lg:max-w-[33.5rem] xl:max-w-[35.5rem]">
            <div className="hero-enter-1 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B89B67]/60 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy shadow-2xs">
                <ShieldCheck className="h-3.5 w-3.5 text-gold-hover" aria-hidden="true" />
                DUBAI &amp; ALL OVER UAE • PARTITION, FIT-OUT &amp; TECHNICAL WORKS
              </span>
            </div>

            <h1 className="hero-enter-2 mt-3 text-balance font-heading text-[34px] leading-[1.15] tracking-[-0.015em] text-[#18232E] sm:text-[42px] sm:leading-[1.14] lg:text-[48px] lg:leading-[1.13] xl:text-[50px]">
              {ui.home.heroTitle}
            </h1>

            <p className="hero-enter-3 mt-3 max-w-xl text-[15px] leading-[1.6] text-[#384452] sm:text-base sm:leading-[1.6]">
              {ui.home.heroSubtitle}
            </p>

            <div className="hero-enter-4 mt-4.5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={buildWhatsAppHref(
                  `Hello ${SITE_INFO.name}, I would like a fast estimate for partitions, loft beds, door fit-outs, or maintenance work in Dubai / UAE.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#169C46] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#127D38] active:scale-[0.98] sm:text-[15px]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{ui.home.heroPrimaryCta}</span>
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#18232E] bg-[#18232E] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-deep active:scale-[0.98] sm:text-[15px]"
              >
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{ui.home.heroCallCta}</span>
              </a>
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="group inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#18232E]/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#18232E] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold active:scale-[0.98] sm:text-[15px]"
              >
                <span>{ui.home.showcaseBtn}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-gold-hover transition-transform duration-200 md:group-hover:translate-x-[3px]" aria-hidden="true" />
              </button>
            </div>

            <div className="hero-enter-5 mt-4 space-y-2 border-t border-[#18232E]/12 pt-3">
              <div className="flex flex-wrap items-center gap-2">
                {[
                  "No-Drill Partition Specialists",
                  "22+ Technical & Fit-Out Works",
                  "Dubai & All 7 Emirates",
                ].map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#18232E]/14 bg-white/95 px-3 py-1 text-xs font-semibold leading-snug text-[#18232E] shadow-2xs"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-gold-hover" aria-hidden="true" />
                    <span>{chip}</span>
                  </span>
                ))}
              </div>
              <p className="text-[13px] font-semibold leading-normal text-[#384452]">
                Fast WhatsApp Photo/Video Estimates &bull; Damage-Free Tile &amp; Wall Care
              </p>
            </div>
          </div>

          {/* Mobile & small tablet clean uncropped Hero image below copy so copy never overlaps */}
          <div className="hero-enter-media mt-7 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#18232E]/12 shadow-md md:hidden">
            <ManagedMediaImage
              image={SITE_MEDIA.hero}
              priority
              sizes="100vw"
              className="h-full w-full object-cover object-[76%_18%]"
            />
          </div>

          {/* Client Value Proposition Strip */}
          <div className="mt-7 grid grid-cols-1 gap-4 rounded-2xl border border-[#18232E]/12 bg-white p-5 shadow-md sm:grid-cols-2 lg:grid-cols-4">
            {trustHighlights.map((item, idx) => {
              const Icon = VALUE_CARD_ICONS[idx % VALUE_CARD_ICONS.length];
              const isWhatsAppCard = idx === 1;
              return (
                <SectionReveal
                  key={item.label}
                  direction="up"
                  delay={idx * 0.07}
                  className="flex flex-col border-l-2 border-gold/80 pl-4 transition-colors duration-200 hover:border-navy"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${
                        isWhatsAppCard
                          ? "bg-[#169C46]/12 text-[#15803D]"
                          : "bg-navy/6 text-gold-hover"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <p className="text-xs font-bold uppercase tracking-wider text-gold-hover">
                      {item.label}
                    </p>
                  </div>
                  <p className="mt-1.5 font-heading text-[20px] leading-[1.22] text-ink sm:text-[21px]">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-ink-muted">
                    {item.detail}
                  </p>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. #services — COMPLETE SERVICES EXPERIENCE */}
      <section
        id="services"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
      >
        <SectionReveal
          direction="down"
          className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
              {ui.home.servicesEyebrow}
            </span>
            <h2 className="mt-2 font-heading text-[28px] leading-[1.2] tracking-[-0.015em] text-ink sm:text-[34px] lg:text-[40px] lg:leading-[1.18]">
              {ui.home.servicesHeading}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-ink-muted sm:text-base sm:leading-[1.6]">
              {ui.servicesPage.heroSubtitle}
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-gold-hover"
          >
            <span>{ui.home.servicesCompareLink}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </SectionReveal>

        <ServicesInteractiveSection />
      </section>

      {/* 3. #projects — Reserved client project and before/after media */}
      <section
        id="projects"
        className="scroll-mt-28 border-y border-border-warm bg-surface py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RecentProjectsSection />

          <div className="mt-16 border-t border-border-warm pt-14">
            <SectionReveal direction="down" className="mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-hover">
                See the Transformation of Our Technical Projects
              </span>
              <h3 className="mt-1.5 font-heading text-[28px] leading-[1.2] tracking-[-0.015em] text-ink sm:text-[34px]">
                BEFORE &amp; AFTER
              </h3>
            </SectionReveal>
            <SectionReveal direction="up">
              <BeforeAfterReservation />
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* 4. #about — STICKY SPLIT-SCREEN EXECUTIVE PROFILE + COUNT-UP METRICS */}
      <section
        id="about"
        className="scroll-mt-28 border-b border-border-warm bg-cream py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Sticky Left Editorial & Credentials Rail */}
            <SectionReveal
              direction="left"
              className="space-y-6 lg:sticky lg:top-28 lg:col-span-5"
            >
              <div className="overflow-hidden rounded-2xl border border-border-warm bg-surface shadow-sm">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#111922]">
                  <ManagedMediaImage
                    image={SITE_MEDIA.aboutTeamBanner}
                    sizes="(max-width: 1024px) 100vw, 45vw"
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

              {/* Count-Up Authority Metrics Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-border-warm bg-surface p-4 shadow-2xs">
                  <p className="font-heading text-3xl font-bold text-navy">
                    <CountUpMetric target={4} />
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-gold-hover">
                    Core Specialist Trades
                  </p>
                </div>
                <div className="rounded-xl border border-border-warm bg-surface p-4 shadow-2xs">
                  <p className="font-heading text-3xl font-bold text-navy">
                    <CountUpMetric target={28} />
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-gold-hover">
                    Technical Services
                  </p>
                </div>
                <div className="rounded-xl border border-border-warm bg-surface p-4 shadow-2xs">
                  <p className="font-heading text-3xl font-bold text-navy">
                    <CountUpMetric target={7} />
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-gold-hover">
                    UAE Emirates Covered
                  </p>
                </div>
                <div className="rounded-xl border border-border-warm bg-surface p-4 shadow-2xs">
                  <p className="font-heading text-3xl font-bold text-navy">
                    <CountUpMetric target={100} suffix="%" />
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-gold-hover">
                    Direct Site Supervision
                  </p>
                </div>
              </div>

              {/* Verified License & Office Card */}
              <div className="rounded-2xl border border-border-warm bg-surface p-5 shadow-2xs">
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
                        {SITE_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-muted">
                      {ui.aboutPage.emailLabel}
                    </dt>
                    <dd className="font-semibold text-navy">
                      <a href={SITE_INFO.secondaryPhoneHref}>
                        {SITE_INFO.secondaryPhoneDisplay}
                      </a>
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-ink-muted">
                      {ui.aboutPage.officeLabel} • {ui.aboutPage.hoursLabel}
                    </dt>
                    <dd className="mt-0.5 text-xs font-medium text-ink">
                      <span className="inline-flex items-center gap-1">
                        <MapPin
                          className="h-3.5 w-3.5 shrink-0 text-gold-hover"
                          aria-hidden="true"
                        />
                        <span>
                          {SITE_INFO.serviceCoverage} • {SITE_INFO.hours.weekdaysLabel}: {SITE_INFO.hours.weekdaysHours}
                        </span>
                      </span>
                    </dd>
                  </div>
                </dl>
              </div>
            </SectionReveal>

            {/* Scrolling Right Story, Values, Testimonials & Bilingual Standards */}
            <div className="space-y-10 lg:col-span-7">
              <SectionReveal direction="down">
                <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
                  {ui.aboutPage.whoEyebrow}
                </span>
                <h2 className="mt-2 font-heading text-[28px] leading-[1.2] tracking-[-0.015em] text-ink sm:text-[34px] lg:text-[40px] lg:leading-[1.18]">
                  {ui.aboutPage.whoHeading}
                </h2>
                <p className="mt-4 text-[15px] leading-[1.65] text-ink-muted sm:text-base sm:leading-[1.65]">
                  {ui.aboutPage.whoP1}
                </p>
                <p className="mt-4 text-[15px] leading-[1.65] text-ink-muted sm:text-base sm:leading-[1.65]">
                  {ui.aboutPage.whoP2}
                </p>
              </SectionReveal>

              <div>
                <SectionReveal direction="down">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
                    {ui.aboutPage.standardsEyebrow}
                  </span>
                  <h3 className="mt-2 font-heading text-2xl font-bold text-ink sm:text-3xl">
                    {ui.aboutPage.standardsHeading}
                  </h3>
                </SectionReveal>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {ui.aboutPage.pillars.map((pillar, idx) => {
                    const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                    return (
                      <SectionReveal
                        key={pillar.title}
                        direction="up"
                        delay={idx * 0.06}
                        className="rounded-2xl border border-border-warm bg-surface p-6 shadow-2xs transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-gold hover:shadow-md"
                      >
                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-gold">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <h4 className="mt-4 font-heading text-[20px] leading-[1.24] text-ink sm:text-[21px]">
                          {pillar.title}
                        </h4>
                        <p className="mt-2 text-[15px] leading-[1.6] text-ink-muted">
                          {pillar.description}
                        </p>
                      </SectionReveal>
                    );
                  })}
                </div>
              </div>

              <SectionReveal direction="down">
                <div className="rounded-2xl bg-navy p-7 text-white shadow-md sm:p-9">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5EE88E]">
                    <WhatsAppIcon className="h-4 w-4" />
                    {SITE_INFO.freeEstimatesOffer} • {SITE_INFO.serviceCoverage}
                  </span>
                  <h3 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
                    {ui.aboutPage.bilingualHeading}
                  </h3>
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
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => scrollToSection("contact")}
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-hover"
                    >
                      <span>{ui.aboutPage.scheduleBtn}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <a
                      href={SITE_INFO.phoneHref}
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-gold"
                    >
                      <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                      <span>{SITE_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 5. #process — 4-STEP DESIGN-BUILD WORKFLOW & COLLAPSED SEARCHABLE FAQ */}
      <section id="process" className="scroll-mt-28">
        <div className="bg-navy py-20 text-white lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionReveal
              direction="down"
              className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
            >
              <div className="max-w-3xl">
                <span className="text-xs font-bold uppercase tracking-wider text-gold">
                  {ui.home.processEyebrow}
                </span>
                <h2 className="mt-2 font-heading text-[28px] leading-[1.2] tracking-[-0.015em] text-white sm:text-[34px] lg:text-[40px] lg:leading-[1.18]">
                  {ui.processPage.heroTitle}
                </h2>
                <p className="mt-3 text-[15px] leading-[1.6] text-on-dark-muted sm:text-base sm:leading-[1.6]">
                  {ui.processPage.heroSubtitle}
                </p>
              </div>
              <Link
                href="/process"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-gold hover:text-white"
              >
                <span>{ui.home.processLink}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </SectionReveal>

            <div className="mt-10 space-y-5">
              {processSteps.map((step, idx) => (
                <SectionReveal
                  key={step.number}
                  direction="up"
                  delay={idx * 0.06}
                >
                  <article className="rounded-2xl border border-white/15 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/60 sm:p-8">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                      <div className="lg:col-span-7">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 font-heading text-lg font-bold text-gold">
                            {step.number}
                          </span>
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-gold">
                              {step.subtitle}
                            </p>
                            <h3 className="font-heading text-[22px] leading-[1.22] text-white sm:text-[28px]">
                              {step.title}
                            </h3>
                          </div>
                        </div>
                        <p className="mt-4 text-[15px] leading-[1.6] text-on-dark-muted sm:text-base sm:leading-[1.6]">
                          {step.description}
                        </p>
                      </div>

                      <div className="rounded-xl border border-white/15 bg-white/5 p-5 lg:col-span-5">
                        <p className="text-xs font-bold uppercase tracking-wider text-gold">
                          {ui.processPage.deliverablesLabel}
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {step.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-white"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </SectionReveal>
              ))}
            </div>
          </div>
        </div>

        {/* Searchable & Categorized FAQ — ALL items COLLAPSED/CLOSED by default */}
        <div className="border-b border-border-warm bg-surface py-20 lg:py-28">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <SectionReveal direction="down" className="mb-8 text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
                {ui.processPage.faqEyebrow}
              </span>
              <h3 className="mt-2 font-heading text-[28px] leading-[1.2] tracking-[-0.015em] text-ink sm:text-[34px]">
                {ui.processPage.faqHeading}
              </h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-ink-muted sm:text-base">
                {ui.processPage.faqSubtitle}
              </p>
            </SectionReveal>

            <SectionReveal direction="left">
              <FaqAccordion faqs={faqs} showFilters={true} defaultOpenFirst={false} />
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* 6. #service-areas — COMPLETE INTERACTIVE SERVICE AREA MAP & COVERAGE */}
      <section
        id="service-areas"
        className="scroll-mt-28 border-b border-border-warm bg-cream py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionReveal
            direction="down"
            className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
          >
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
                {ui.home.areasEyebrow}
              </span>
              <h2 className="mt-2 font-heading text-[28px] leading-[1.2] tracking-[-0.015em] text-ink sm:text-[34px] lg:text-[40px] lg:leading-[1.18]">
                {ui.serviceAreasPage.heroTitle}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-ink-muted sm:text-base sm:leading-[1.6]">
                {ui.serviceAreasPage.heroSubtitle}
              </p>
            </div>
            <Link
              href="/service-areas"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-hover"
            >
              <span>{ui.home.areasAllLink}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </SectionReveal>

          <div className="flex flex-wrap gap-2">
            {serviceAreas.map((area) => {
              const isSelected = focusedAreaId === area.id;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => {
                    setFocusedAreaId(area.id);
                    scrollToSection(area.id);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold shadow-2xs transition-all duration-200 ${
                    isSelected
                      ? "bg-navy text-white"
                      : "border border-border-warm bg-surface text-ink hover:-translate-y-0.5 hover:border-gold hover:text-gold-hover"
                  }`}
                >
                  <MapPin
                    className={`h-3.5 w-3.5 ${
                      isSelected ? "text-gold" : "text-gold-hover"
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    {area.city}, {area.state}
                    {area.isHeadquarters ? ` ${ui.serviceAreasPage.hqBadge}` : ""}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Embedded Interactive Google Maps Headquarters Coverage */}
          <SectionReveal direction="left">
            <div className="overflow-hidden rounded-2xl border border-border-warm bg-surface shadow-sm lg:grid lg:grid-cols-12">
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-hover">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    {ui.serviceAreasPage.hqEyebrow} • {SITE_INFO.googleRating.label}
                  </span>
                  <h3 className="mt-2 font-heading text-2xl font-bold text-ink sm:text-3xl">
                    {SITE_INFO.address.full}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted">
                    {SITE_INFO.name} • {SITE_INFO.licenseBadge}
                  </p>
                  <div className="mt-4 space-y-1.5 text-xs text-ink-muted sm:text-sm">
                    <p className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-gold-hover" aria-hidden="true" />
                      <span>
                        {`${SITE_INFO.hours.weekdaysLabel}: ${SITE_INFO.hours.weekdaysHours} (${SITE_INFO.hours.weekendLabel}: ${SITE_INFO.hours.weekendHours})`}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gold-hover" aria-hidden="true" />
                      <a
                        href={SITE_INFO.phoneHref}
                        className="font-semibold text-navy hover:text-gold-hover"
                      >
                        {SITE_INFO.phoneInternational}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppHref(
                      `Hello ${SITE_INFO.name}, I would like to book a site visit or request an estimate in Dubai / UAE.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-[#169C46] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#127D38]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>WhatsApp {SITE_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="inline-flex items-center gap-2 rounded-md border border-border-warm bg-cream px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-gold"
                  >
                    <Phone className="h-4 w-4 text-gold-hover" aria-hidden="true" />
                    <span>Call {SITE_INFO.phoneLocal}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => triggerCityEstimate("Dubai, UAE")}
                    className="inline-flex items-center gap-2 rounded-md bg-gold px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gold-hover"
                  >
                    <span>Quote Form</span>
                  </button>
                </div>
              </div>

              <div className="min-h-[280px] border-t border-border-warm bg-cream lg:col-span-7 lg:border-l lg:border-t-0">
                <iframe
                  title="Raad & Barq Technical Services L.L.C — Dubai, UAE"
                  src={SITE_INFO.address.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[300px] w-full border-0"
                />
              </div>
            </div>
          </SectionReveal>

          {/* Complete 5 Regional City Breakdown Cards */}
          <div className="space-y-8">
            {serviceAreas.map((area, index) => {
              const isFocused = focusedAreaId === area.id;
              return (
                <SectionReveal
                  key={area.id}
                  direction="left"
                  delay={Math.min(index * 0.05, 0.2)}
                >
                  <article
                    id={area.id}
                    className={`scroll-mt-28 overflow-hidden rounded-2xl border bg-surface shadow-sm transition-all duration-300 md:hover:-translate-y-1 ${
                      isFocused
                        ? "border-gold shadow-md"
                        : "border-border-warm hover:border-gold/70 hover:shadow-md"
                    }`}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      <div
                        className={`relative aspect-[16/10] w-full overflow-hidden bg-cream lg:col-span-5 lg:aspect-auto lg:min-h-[360px] ${
                          index % 2 === 1 ? "lg:order-2" : ""
                        }`}
                      >
                        <ManagedMediaImage
                          key={`${area.image.localPath}-${area.image.url}`}
                          image={area.image}
                          className="h-full w-full object-cover object-center"
                        />
                        <div className="absolute bottom-4 left-4">
                          <span className="inline-flex items-center gap-1.5 rounded-md bg-white/95 px-3 py-1.5 text-xs font-bold text-ink shadow-sm">
                            <MapPin
                              className="h-3.5 w-3.5 text-gold-hover"
                              aria-hidden="true"
                            />
                            {area.city}, {area.state}
                          </span>
                        </div>
                      </div>

                      <div
                        className={`p-6 sm:p-8 lg:col-span-7 ${
                          index % 2 === 1 ? "lg:order-1" : ""
                        }`}
                      >
                        <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
                          {area.region}
                        </span>
                        <h3 className="mt-1 font-heading text-[22px] leading-[1.22] text-ink sm:text-[28px]">
                          {area.headline}
                        </h3>
                        <p className="mt-3 text-[15px] leading-[1.6] text-ink-muted sm:text-base sm:leading-[1.6]">
                          {area.description}
                        </p>

                        <div className="mt-4 rounded-xl border border-border-warm bg-cream/70 p-4">
                          <p className="text-xs font-bold uppercase tracking-wider text-ink">
                            {ui.serviceAreasPage.localFocusLabel}
                          </p>
                          <p className="mt-1 text-sm leading-[1.6] text-ink-muted">
                            {area.localFocus}
                          </p>
                        </div>

                        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-ink">
                              {ui.serviceAreasPage.popularProjectsLabel}
                            </p>
                            <ul className="mt-2.5 space-y-2">
                              {area.popularProjects.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 text-xs text-ink sm:text-sm"
                                >
                                  <CheckCircle2
                                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-hover"
                                    aria-hidden="true"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-ink">
                              {ui.serviceAreasPage.nearbyLabel}
                            </p>
                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {area.nearbyCommunities.map((community) => (
                                <span
                                  key={community}
                                  className="rounded-md border border-border-warm bg-cream px-2.5 py-1 text-xs font-medium text-ink"
                                >
                                  {community}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 flex flex-wrap gap-3 border-t border-border-warm pt-5">
                          <button
                            type="button"
                            onClick={() =>
                              triggerCityEstimate(`${area.city}, ${area.state}`)
                            }
                            className="group inline-flex min-h-[44px] items-center gap-2 rounded-md bg-gold px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-hover active:scale-[0.98]"
                          >
                            <span>
                              {ui.serviceAreasPage.estimateIn} {area.city}
                            </span>
                            <ArrowRight className="h-4 w-4 transition-transform duration-200 md:group-hover:translate-x-[3px]" aria-hidden="true" />
                          </button>
                          <a
                            href={buildWhatsAppHref(
                              `Hello ${SITE_INFO.name}, I need a fast quote or site visit in ${area.city}, ${area.state}.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#169C46] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#127D38] active:scale-[0.98]"
                          >
                            <WhatsAppIcon className="h-4 w-4" />
                            <span>WhatsApp ({area.city})</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => scrollToSection("projects")}
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-border-warm bg-cream px-4 py-2.5 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-gold active:scale-[0.98]"
                          >
                            <span>{ui.serviceAreasPage.browseProjects}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </SectionReveal>
              );
            })}
          </div>

          <SectionReveal direction="down">
            <div className="rounded-2xl bg-navy p-8 text-white shadow-sm">
              <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold">
                    {ui.serviceAreasPage.bottomEyebrow}
                  </span>
                  <h3 className="mt-1 font-heading text-2xl font-bold text-white sm:text-3xl">
                    {ui.serviceAreasPage.bottomHeading}
                  </h3>
                  <p className="mt-2 text-sm text-on-dark-muted">
                    {ui.serviceAreasPage.bottomBody}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={SITE_INFO.phoneHref}
                    className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-bold text-white hover:bg-gold-hover"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{SITE_INFO.phoneDisplay}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => scrollToSection("contact")}
                    className="inline-flex items-center gap-2 rounded-md border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:border-gold"
                  >
                    <span>{ui.serviceAreasPage.checkAddressBtn}</span>
                  </button>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 7. #contact — UNIFIED TWO-COLUMN ESTIMATE STUDIO & DIRECT CONTACT */}
      <section id="contact" className="scroll-mt-28 bg-surface py-20 lg:py-28">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionReveal direction="down" className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
              {SITE_INFO.freeEstimatesOffer} • {SITE_INFO.serviceCoverage}
            </span>
            <h2 className="mt-2 font-heading text-[28px] leading-[1.2] tracking-[-0.015em] text-ink sm:text-[34px] lg:text-[40px] lg:leading-[1.18]">
              {ui.contactPage.heroTitle}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-ink-muted sm:text-base sm:leading-[1.6]">
              {ui.contactPage.heroSubtitle}
            </p>
          </SectionReveal>

          <SectionReveal direction="left">
            <ContactWorkspace directContactSlot={directContactCard} />
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
