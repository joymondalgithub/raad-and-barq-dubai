"use client";

import {
  Clock,
  ExternalLink,
  Globe,
  MapPin,
  Phone,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { SITE_INFO } from "@/data/siteData";
import { getUiStrings } from "@/data/uiStrings";
import { useLanguage } from "@/context/LanguageContext";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactWorkspace } from "@/components/ContactWorkspace";

export function ContactPageClient() {
  const { language } = useLanguage();
  const ui = getUiStrings(language);

  return (
    <>
      <section className="bg-navy py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: ui.nav.contact }]} variant="dark" />
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {SITE_INFO.taglineShort}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
              <Globe className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {SITE_INFO.freeEstimatesOffer} • {SITE_INFO.serviceCoverage}
            </span>
          </div>
          <h1 className="mt-4 max-w-3xl font-heading text-[34px] leading-[1.15] tracking-[-0.015em] text-white sm:text-[42px] lg:text-[48px] lg:leading-[1.14]">
            {ui.contactPage.heroTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.6] text-on-dark-muted sm:text-base sm:leading-[1.6]">
            {ui.contactPage.heroSubtitle}
          </p>
        </div>
      </section>

      <section className="border-b border-border-warm bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={SITE_INFO.phoneHref}
              className="rounded-xl border border-border-warm bg-cream/50 p-4 transition-colors hover:border-gold"
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-hover">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{ui.contactPage.phoneTitle}</span>
              </div>
              <p className="mt-1.5 font-heading text-xl font-bold text-ink">
                {SITE_INFO.phoneDisplay}
              </p>
              <p className="mt-0.5 text-xs text-ink-muted">
                {ui.contactPage.phoneSub}
              </p>
            </a>

            <a
              href={SITE_INFO.secondaryPhoneHref}
              className="rounded-xl border border-border-warm bg-cream/50 p-4 transition-colors hover:border-gold"
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-hover">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{ui.contactPage.emailsTitle}</span>
              </div>
              <p className="mt-1.5 font-heading text-xl font-bold text-ink">
                {SITE_INFO.secondaryPhoneDisplay}
              </p>
              <p className="mt-0.5 text-xs text-ink-muted">
                Local: {SITE_INFO.secondaryPhoneLocal}
              </p>
            </a>

            <div className="rounded-xl border border-border-warm bg-cream/50 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-hover">
                <UserCheck className="h-4 w-4" aria-hidden="true" />
                <span>{ui.contactPage.leaderTitle}</span>
              </div>
              <p className="mt-1.5 font-heading text-lg font-bold text-ink">
                {SITE_INFO.name}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-ink-muted">
                {SITE_INFO.taglineShort}
              </p>
            </div>

            <div className="rounded-xl border border-border-warm bg-cream/50 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-hover">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>{ui.contactPage.hoursTitle}</span>
              </div>
              <p className="mt-1.5 text-xs font-bold text-ink">
                {SITE_INFO.hours.weekdaysLabel}: {SITE_INFO.hours.weekdaysHours}
              </p>
              <p className="mt-0.5 text-xs text-ink-muted">
                {SITE_INFO.hours.weekendLabel}: {SITE_INFO.hours.weekendHours}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <h2 className="sr-only">Project Scope Estimator and WhatsApp Enquiry Form</h2>
        <ContactWorkspace />
      </section>

      <section className="border-t border-border-warm bg-surface py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-border-warm bg-cream/40 shadow-sm lg:grid lg:grid-cols-12">
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-hover">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  {ui.contactPage.mapsEyebrow} • {SITE_INFO.googleRating.label}
                </span>
                <h2 className="mt-2 font-heading text-2xl font-bold text-ink sm:text-3xl">
                  {SITE_INFO.name}
                </h2>
                <p className="mt-2 text-sm font-medium text-ink">
                  {SITE_INFO.address.full}
                </p>
                <div className="mt-4 space-y-1.5 border-t border-border-warm pt-4 text-xs text-ink-muted sm:text-sm">
                  <p>
                    <strong className="text-ink">
                      {SITE_INFO.hours.weekdaysLabel}:
                    </strong>{" "}
                    {SITE_INFO.hours.weekdaysHours}
                  </p>
                  <p>
                    <strong className="text-ink">
                      {SITE_INFO.hours.weekendLabel}:
                    </strong>{" "}
                    {SITE_INFO.hours.weekendHours}
                  </p>
                  <p>
                    <strong className="text-ink">{ui.home.directPhoneLabel}:</strong>{" "}
                    <a
                      href={SITE_INFO.phoneHref}
                      className="font-semibold text-navy hover:text-gold-hover"
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>
                  </p>
                  <p>
                    <strong className="text-ink">
                      {ui.contactPage.serviceAreasLabel}
                    </strong>{" "}
                    {SITE_INFO.serviceRegionSummary}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={SITE_INFO.whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
                >
                  <span>WhatsApp {SITE_INFO.phoneDisplay}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE_INFO.secondaryPhoneHref}
                  className="inline-flex items-center gap-2 rounded-md border border-border-warm bg-white px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-gold"
                >
                  <Phone className="h-4 w-4 text-gold-hover" aria-hidden="true" />
                  <span>{SITE_INFO.secondaryPhoneDisplay}</span>
                </a>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-md bg-gold px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gold-hover"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{SITE_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="min-h-[300px] border-t border-border-warm bg-cream lg:col-span-7 lg:border-l lg:border-t-0">
              <iframe
                title="Raad & Barq Technical Services L.L.C — Dubai, UAE"
                src={SITE_INFO.address.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[320px] w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
