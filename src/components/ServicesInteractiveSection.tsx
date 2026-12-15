"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  buildWhatsAppHref,
  SITE_INFO,
  type ServiceSlug,
} from "@/data/siteData";
import { getLocalizedSiteData } from "@/data/siteDataEs";
import { getUiStrings } from "@/data/uiStrings";
import { useLanguage } from "@/context/LanguageContext";
import { ManagedMediaImage } from "@/components/ManagedMediaImage";
import { SectionReveal } from "@/components/SectionReveal";
import { ServicePartsBrowser } from "@/components/ServicePartsBrowser";

export function ServicesInteractiveSection() {
  const { language } = useLanguage();
  const ui = getUiStrings(language);
  const { services } = getLocalizedSiteData(language);

  const [activeSlug, setActiveSlug] = useState<ServiceSlug>(
    "partitions-loft-beds"
  );
  const [expandedCardSlug, setExpandedCardSlug] = useState<ServiceSlug | null>(
    null
  );

  useEffect(() => {
    const onSelectService = (event: Event) => {
      const detail = (event as CustomEvent<ServiceSlug>).detail;
      if (detail) {
        setActiveSlug(detail);
        setExpandedCardSlug(detail);
      }
    };
    window.addEventListener("sbr-select-service", onSelectService);
    return () =>
      window.removeEventListener("sbr-select-service", onSelectService);
  }, []);

  const activeService =
    services.find((s) => s.slug === activeSlug) ?? services[0];

  const scrollToContactWithService = (slug: ServiceSlug) => {
    window.dispatchEvent(
      new CustomEvent("sbr-prefill-service", { detail: slug })
    );
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="space-y-10">
      {/* Interactive Service Selector Tabs */}
      <div className="rounded-2xl border border-border-warm bg-surface p-5 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-8">
        <div
          role="tablist"
          aria-label={ui.home.servicesHeading}
          className="flex flex-wrap gap-2 border-b border-border-warm pb-5"
        >
          {services.map((service) => {
            const isSelected = service.slug === activeSlug;
            return (
              <button
                key={service.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveSlug(service.slug)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  isSelected
                    ? "bg-navy text-white shadow-sm"
                    : "border border-border-warm bg-cream/70 text-ink-muted hover:border-gold hover:text-ink"
                }`}
              >
                {service.title}
              </button>
            );
          })}
        </div>

        {/* Active Service Full Detail Panel */}
        <div
          key={activeService.slug}
          className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start"
        >
          <div className="space-y-4 lg:col-span-5">
            <div className="group/img relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#18232E]/12 bg-[#FAF8F5] transition-colors duration-300 hover:border-[#B89B67]/60">
              <ManagedMediaImage
                key={`${activeService.image.localPath}-${activeService.image.url}`}
                image={activeService.image}
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/img:scale-[1.03]"
              />
            </div>

            <div className="rounded-xl bg-navy p-5 text-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-gold">
                  {ui.serviceDetail.benchmarkTitle} • {SITE_INFO.serviceCoverage}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-on-dark-muted">
                  <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  {activeService.timeline}
                </span>
              </div>
              <p className="mt-1 font-heading text-2xl font-bold text-white">
                {activeService.priceRangeHint}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-on-dark-muted">
                {ui.serviceDetail.benchmarkNote}
              </p>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-hover">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {activeService.tagline}
              </span>
              <h3 className="mt-1.5 font-heading text-[26px] leading-[1.2] text-ink sm:text-[32px]">
                {activeService.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-muted sm:text-base sm:leading-[1.6]">
                {activeService.description}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-ink">
                {ui.servicesPage.scopeTitle}
              </h4>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {activeService.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-snug text-ink sm:text-sm"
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

            <div className="rounded-xl border border-border-warm bg-cream/60 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-hover">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>{ui.serviceDetail.idealFor}</span>
              </div>
              <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {activeService.idealFor.map((point) => (
                  <li key={point} className="text-xs leading-relaxed text-ink">
                    • {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={buildWhatsAppHref(
                  `Hello ${SITE_INFO.name}, I would like a quote for ${activeService.title} in Dubai / UAE.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#169C46] px-5 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#127D38]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{ui.servicesPage.requestEstimate}</span>
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-md border border-[#18232E] bg-[#18232E] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
              >
                <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Call {SITE_INFO.phoneLocal}</span>
              </a>
              <button
                type="button"
                onClick={() => scrollToContactWithService(activeService.slug)}
                className="inline-flex items-center gap-2 rounded-md border border-border-warm bg-cream px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-gold"
              >
                <span>Quote Form</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link
                href={`/services/${activeService.slug}`}
                className="inline-flex items-center gap-2 rounded-md border border-border-warm bg-surface px-4 py-3 text-sm font-semibold text-ink-muted transition-colors hover:border-gold hover:text-ink"
              >
                <span>{ui.servicesPage.exploreDetails}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Gap-Free Staggered Cascade 5-Service Directory */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {services.map((service, index) => {
          const isLastFullWidth = index === services.length - 1;
          const isExpanded = expandedCardSlug === service.slug;

          return (
            <SectionReveal
              key={service.slug}
              direction="up"
              delay={(index % 2) * 0.07}
              className={isLastFullWidth ? "md:col-span-2" : "h-full"}
            >
              <article
                className={`group overflow-hidden rounded-2xl border border-border-warm bg-surface shadow-sm transition-all duration-300 md:hover:-translate-y-1 hover:border-gold hover:shadow-md active:scale-[0.99] ${
                  isLastFullWidth
                    ? "grid grid-cols-1 lg:grid-cols-12"
                    : "flex h-full flex-col"
                }`}
              >
                <div
                  className={
                    isLastFullWidth
                      ? "flex items-center p-4 pb-0 lg:col-span-5 lg:p-6 lg:pr-0"
                      : "p-4 pb-0"
                  }
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#18232E]/12 bg-[#FAF8F5] transition-colors duration-300 hover:border-[#B89B67]/60">
                    <ManagedMediaImage
                      key={`card-${service.image.localPath}-${service.image.url}`}
                      image={service.image}
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

              <div
                className={`flex flex-1 flex-col justify-between p-6 ${
                  isLastFullWidth ? "lg:col-span-7" : ""
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-gold-hover">
                      0{index + 1} • {service.shortTitle}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full border border-border-warm bg-surface px-2.5 py-1 text-xs font-medium text-ink-muted">
                        <Clock className="h-3 w-3 text-gold-hover" aria-hidden="true" />
                        {service.timeline}
                      </span>
                      <span className="rounded-full border border-border-warm bg-cream px-3 py-1 text-xs font-semibold text-ink">
                        {service.priceRangeHint}
                      </span>
                    </div>
                  </div>
                  <h3 className="mt-2.5 font-heading text-[21px] leading-[1.24] text-ink sm:text-[22px]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-ink-muted">
                    {service.summary}
                  </p>

                  <ul
                    className={`mt-4 grid gap-2 border-t border-border-warm pt-4 ${
                      isLastFullWidth
                        ? "grid-cols-1 sm:grid-cols-2"
                        : "grid-cols-1"
                    }`}
                  >
                    {service.deliverables
                      .slice(0, isExpanded ? service.deliverables.length : 3)
                      .map((item) => (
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

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isExpanded
                        ? "mt-4 grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="grid grid-cols-1 gap-3 border-t border-border-warm pt-4 sm:grid-cols-2">
                        {service.processSteps.map((st) => (
                          <div
                            key={st.step}
                            className="rounded-lg border border-border-warm bg-cream/60 p-3 text-xs"
                          >
                            <p className="font-bold text-navy">
                              {st.step}. {st.title}
                            </p>
                            <p className="mt-1 text-ink-muted">{st.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border-warm pt-4">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedCardSlug(isExpanded ? null : service.slug)
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-gold-hover sm:text-sm"
                  >
                    <span>
                      {isExpanded ? "Hide Scope Details" : "Expand Scope & Steps"}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ease-out ${
                        isExpanded ? "rotate-180" : "rotate-0"
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={buildWhatsAppHref(
                        `Hello ${SITE_INFO.name}, I would like a quote for ${service.title} in Dubai / UAE.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#169C46] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#127D38]"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={SITE_INFO.phoneHref}
                      title={`Call ${SITE_INFO.phoneLocal}`}
                      className="inline-flex items-center gap-1 rounded-md border border-[#18232E] bg-[#18232E] px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-navy-deep"
                    >
                      <Phone className="h-3 w-3 text-gold" aria-hidden="true" />
                      <span>Call {SITE_INFO.phoneLocal}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => scrollToContactWithService(service.slug)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-hover transition-colors hover:text-ink sm:text-sm"
                    >
                      <span>{ui.home.freeEstimateLink}</span>
                    </button>
                  </div>
                </div>
              </div>
              </article>
            </SectionReveal>
          );
        })}
      </div>

      {/* 4-Part Interactive Service Browser */}
      <ServicePartsBrowser />
    </div>
  );
}
