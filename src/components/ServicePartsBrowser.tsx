"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  buildWhatsAppHref,
  ON_CALL_TRADES,
  SERVICE_PARTS,
  SITE_INFO,
  type ServicePartId,
} from "@/data/siteData";
import { ManagedMediaImage } from "@/components/ManagedMediaImage";
import { SectionReveal } from "@/components/SectionReveal";

export function ServicePartsBrowser() {
  const [activePart, setActivePart] = useState<"all" | ServicePartId>("all");

  const visibleParts =
    activePart === "all"
      ? SERVICE_PARTS
      : SERVICE_PARTS.filter((part) => part.id === activePart);

  const totalCount = SERVICE_PARTS.reduce(
    (sum, part) => sum + part.items.length,
    0
  );

  return (
    <div className="rounded-2xl border border-border-warm bg-surface p-6 shadow-sm sm:p-8">
      <div className="flex flex-col gap-4 border-b border-border-warm pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-gold-hover">
            Structured Service Directory • {SITE_INFO.serviceCoverage}
          </span>
          <h3 className="mt-1 font-heading text-2xl font-bold text-ink sm:text-3xl">
            Browse Services by Category
          </h3>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-ink-muted sm:text-sm">
            Organized into 4 clear parts so you can quickly find partitions, loft beds, doors, renovation, AC, MEP, CCTV, or on-call technicians.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={buildWhatsAppHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#169C46] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#127D38] sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>WhatsApp {SITE_INFO.phoneDisplay}</span>
          </a>
          <a
            href={SITE_INFO.secondaryPhoneHref}
            className="inline-flex items-center gap-2 rounded-md border border-border-warm bg-cream px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-gold sm:text-sm"
          >
            <Phone className="h-4 w-4 text-gold-hover" aria-hidden="true" />
            <span>{SITE_INFO.secondaryPhoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Interactive Part Filter Tabs — Clean, Scannable, Mobile-Friendly */}
      <div
        role="tablist"
        aria-label="Filter services by part"
        className="mt-5 flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activePart === "all"}
          onClick={() => setActivePart("all")}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:px-4 sm:text-sm ${
            activePart === "all"
              ? "bg-navy text-white shadow-sm"
              : "border border-border-warm bg-cream/70 text-ink-muted hover:border-gold hover:text-ink"
          }`}
        >
          <span>All 4 Parts</span>
          <span
            className={`rounded-full px-1.5 py-0.5 text-xs font-bold ${
              activePart === "all"
                ? "bg-white/15 text-gold"
                : "bg-surface text-ink-muted"
            }`}
          >
            {totalCount}
          </span>
        </button>
        {SERVICE_PARTS.map((part) => {
          const isSelected = activePart === part.id;
          return (
            <button
              key={part.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActivePart(part.id)}
              className={`inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-full px-3.5 py-2 text-left text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:px-4 sm:text-sm ${
                isSelected
                  ? "bg-navy text-white shadow-sm"
                  : "border border-border-warm bg-cream/70 text-ink-muted hover:border-gold hover:text-ink"
              }`}
            >
              <span
                className={`text-xs font-bold uppercase tracking-wider ${
                  isSelected ? "text-gold" : "text-gold-hover"
                }`}
              >
                {part.partLabel}
              </span>
              <span className="truncate">{part.title}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-xs font-bold ${
                  isSelected
                    ? "bg-white/15 text-white"
                    : "bg-surface text-ink-muted"
                }`}
              >
                {part.items.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grouped Service Part Sections */}
      <div className="mt-8 space-y-10">
        {visibleParts.map((part) => (
          <section
            key={part.id}
            aria-labelledby={`heading-${part.id}`}
            className="space-y-4"
          >
            <div className="flex flex-col justify-between gap-2 border-l-4 border-gold pl-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-gold-hover">
                  {part.partLabel}
                </span>
                <h4
                  id={`heading-${part.id}`}
                  className="mt-0.5 font-heading text-[22px] leading-[1.22] text-ink sm:text-[26px]"
                >
                  {part.title}
                </h4>
                <p className="mt-1 text-[15px] leading-[1.6] text-ink-muted">
                  {part.description}
                </p>
              </div>
              <span className="shrink-0 text-xs font-semibold text-ink-muted">
                {part.items.length} services
              </span>
            </div>

            <div
              className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${
                part.id === "part-1"
                  ? "lg:grid-cols-4"
                  : part.id === "part-4"
                    ? "lg:grid-cols-2"
                    : "lg:grid-cols-3"
              }`}
            >
              {part.items.map((item, idx) => (
                <SectionReveal
                  key={item.name}
                  direction="up"
                  delay={(idx % 4) * 0.06}
                  className="h-full"
                >
                  <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border-warm bg-cream/40 transition-all duration-200 md:hover:-translate-y-1 hover:border-gold hover:bg-cream hover:shadow-md active:scale-[0.99]">
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy/5">
                      <ManagedMediaImage
                        image={item.image}
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    <span className="absolute left-2.5 top-2.5 inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-navy/95 px-2 text-xs font-bold text-gold shadow-sm group-hover:bg-gold group-hover:text-white">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    {item.badge && (
                      <span className="absolute right-2.5 top-2.5 rounded-md bg-gold px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <p className="font-heading text-[19px] leading-[1.25] text-ink group-hover:text-navy sm:text-[20px]">
                        {item.name}
                      </p>
                      <p className="mt-1.5 text-sm leading-[1.6] text-ink-muted">
                        {item.shortNote}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border-warm/80 pt-3">
                      <a
                        href={buildWhatsAppHref(
                          `Hello ${SITE_INFO.name}, I would like a quote for ${item.name} in Dubai / UAE.`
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
                        title={`Call ${SITE_INFO.phoneDisplay}`}
                        className="inline-flex items-center gap-1 rounded-md border border-border-warm bg-surface px-2.5 py-1.5 text-[11px] font-semibold text-ink transition-colors hover:border-gold hover:text-navy"
                      >
                        <Phone className="h-3 w-3 text-gold-hover" aria-hidden="true" />
                        <span>{SITE_INFO.phoneLocal}</span>
                      </a>
                      <a
                        href={SITE_INFO.secondaryPhoneHref}
                        title={`Call ${SITE_INFO.secondaryPhoneDisplay}`}
                        className="inline-flex items-center gap-1 rounded-md border border-border-warm bg-surface px-2.5 py-1.5 text-[11px] font-semibold text-ink-muted transition-colors hover:border-gold hover:text-navy"
                      >
                        <span>{SITE_INFO.secondaryPhoneLocal}</span>
                      </a>
                    </div>
                  </div>
                </article>
              </SectionReveal>
              ))}
            </div>
          </section>
        ))}

        {/* Dedicated On-Call Specialist Trades Highlight Strip */}
        {(activePart === "all" || activePart === "part-4") && (
          <div className="rounded-2xl border border-gold/35 bg-navy p-6 text-white shadow-sm sm:p-7">
            <div className="flex flex-col gap-3 border-b border-white/15 pb-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-gold">
                  Fast Dispatch • {SITE_INFO.serviceCoverage}
                </span>
                <h4 className="mt-1 font-heading text-xl font-bold text-white sm:text-2xl">
                  On-Call Specialist Trades
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 rounded-md bg-gold px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-gold-hover"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call {SITE_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={SITE_INFO.secondaryPhoneHref}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/25 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-gold"
                >
                  <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>{SITE_INFO.secondaryPhoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ON_CALL_TRADES.map((trade) => (
                <div
                  key={trade.title}
                  className="flex flex-col justify-between rounded-xl border border-white/15 bg-white/5 p-4"
                >
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gold">
                      {trade.subtitle}
                    </p>
                    <p className="mt-1 font-heading text-lg font-bold text-white">
                      {trade.title}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-on-dark-muted">
                      {trade.description}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-3">
                    <a
                      href={buildWhatsAppHref(
                        `Hello ${SITE_INFO.name}, I need an on-call ${trade.title} in Dubai / UAE.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded bg-[#169C46] px-2.5 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-[#127D38]"
                    >
                      <WhatsAppIcon className="h-3 w-3" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={SITE_INFO.phoneHref}
                      title={`Call ${SITE_INFO.phoneDisplay}`}
                      className="inline-flex items-center gap-1 rounded border border-white/25 px-2 py-1.5 text-[11px] font-semibold text-white transition-colors hover:border-gold"
                    >
                      <Phone className="h-3 w-3 text-gold" aria-hidden="true" />
                      <span>{SITE_INFO.phoneLocal}</span>
                    </a>
                    <a
                      href={SITE_INFO.secondaryPhoneHref}
                      title={`Call ${SITE_INFO.secondaryPhoneDisplay}`}
                      className="inline-flex items-center gap-1 rounded border border-white/20 px-2 py-1.5 text-[11px] font-medium text-on-dark-muted transition-colors hover:border-gold hover:text-white"
                    >
                      <span>{SITE_INFO.secondaryPhoneLocal}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
