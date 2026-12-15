"use client";

import { useState } from "react";
import {
  Calculator,
  ArrowDownRight,
  Clock,
  Phone,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { buildWhatsAppHref, SITE_INFO, type ServiceSlug } from "@/data/siteData";
import { getLocalizedSiteData } from "@/data/siteDataEs";
import { getUiStrings } from "@/data/uiStrings";
import { useLanguage } from "@/context/LanguageContext";

type ProjectScale = "compact" | "standard" | "custom";
type FinishTier = "essential" | "signature" | "architectural";

interface ProjectEstimatorProps {
  onApplyToForm?: (
    serviceSlug: ServiceSlug,
    summaryText: string,
    rangeLabel: string
  ) => void;
}

export function ProjectEstimator({ onApplyToForm }: ProjectEstimatorProps) {
  const { language } = useLanguage();
  const ui = getUiStrings(language);
  const { services } = getLocalizedSiteData(language);

  const [serviceSlug, setServiceSlug] = useState<ServiceSlug>(
    "partitions-loft-beds"
  );
  const [scale, setScale] = useState<ProjectScale>("standard");
  const [finish, setFinish] = useState<FinishTier>("signature");
  const [includeMepDoors, setIncludeMepDoors] = useState(true);

  const selectedService =
    services.find((s) => s.slug === serviceSlug) ?? services[0];

  const handleApply = () => {
    const scaleLabel = ui.estimator.scales[scale].label;
    const finishLabel = ui.estimator.finishes[finish].label;
    const scopeLabel = "Custom Site Visit & Quote";
    const summary = `Scope Request: ${selectedService.title} | Scale: ${scaleLabel} | Finish: ${finishLabel}${includeMepDoors ? " | Includes AC/Electrical/Doors" : ""}`;
    onApplyToForm?.(serviceSlug, summary, scopeLabel);
  };

  const whatsappHref = buildWhatsAppHref(
    `Hello ${SITE_INFO.name}, I would like a site visit & quote for ${selectedService.title} (Scale: ${ui.estimator.scales[scale].label}, Finish: ${ui.estimator.finishes[finish].label}${includeMepDoors ? ", including AC/Electrical/Doors" : ""}).`
  );

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-[#18232E]/12 bg-surface p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-warm pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-hover">
            <Calculator className="h-4 w-4" aria-hidden="true" />
            {ui.estimator.eyebrow}
          </span>
          <h3 className="mt-1 font-heading text-[22px] leading-[1.22] text-ink sm:text-[26px]">
            {ui.estimator.title}
          </h3>
        </div>
        <span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-ink-muted">
          {ui.estimator.badge}
        </span>
      </div>

      <div className="mt-6 space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
            {ui.estimator.step1}
          </p>
          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const active = service.slug === serviceSlug;
              return (
                <button
                  key={service.slug}
                  type="button"
                  onClick={() => setServiceSlug(service.slug)}
                  className={`rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${
                    active
                      ? "border-gold bg-navy text-white shadow-sm"
                      : "border-border-warm bg-cream/50 text-ink hover:border-gold"
                  }`}
                >
                  <span className="block font-semibold">{service.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
            {ui.estimator.step2}
          </p>
          <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {(["compact", "standard", "custom"] as const).map((key) => {
              const opt = ui.estimator.scales[key];
              const active = scale === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setScale(key)}
                  className={`rounded-lg border p-3 text-left transition-colors ${
                    active
                      ? "border-gold bg-cream ring-1 ring-gold"
                      : "border-border-warm bg-surface hover:border-gold/60"
                  }`}
                >
                  <span className="block text-sm font-bold text-ink">
                    {opt.label}
                  </span>
                  <span className="mt-1 block text-xs leading-snug text-ink-muted">
                    {opt.desc}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
            {ui.estimator.step3}
          </p>
          <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {(["essential", "signature", "architectural"] as const).map((key) => {
              const opt = ui.estimator.finishes[key];
              const active = finish === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFinish(key)}
                  className={`rounded-lg border p-3 text-left transition-colors ${
                    active
                      ? "border-gold bg-cream ring-1 ring-gold"
                      : "border-border-warm bg-surface hover:border-gold/60"
                  }`}
                >
                  <span className="block text-sm font-bold text-ink">
                    {opt.label}
                  </span>
                  <span className="mt-1 block text-xs leading-snug text-ink-muted">
                    {opt.desc}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-border-warm bg-cream/60 p-4">
          <div>
            <span className="block text-sm font-bold text-ink">
              {ui.estimator.permitsTitle}
            </span>
            <span className="block text-xs text-ink-muted">
              {ui.estimator.permitsSubtitle}
            </span>
          </div>
          <input
            type="checkbox"
            checked={includeMepDoors}
            onChange={(e) => setIncludeMepDoors(e.target.checked)}
            className="h-5 w-5 rounded border-border-warm accent-navy"
          />
        </label>
      </div>

      {/* Custom Site Visit Output */}
      <div className="mt-6 rounded-xl bg-navy p-5 text-white sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gold">
              {ui.estimator.rangeEyebrow}
            </p>
            <p className="mt-1 font-heading text-2xl font-bold text-white sm:text-3xl">
              Custom Site Visit &amp; Quote
            </p>
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-on-dark-muted">
              <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>
                {ui.estimator.durationLabel} {selectedService.timeline}
              </span>
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:items-end">
            {onApplyToForm && (
              <button
                type="button"
                onClick={handleApply}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
              >
                <span>{ui.estimator.useInForm}</span>
                <ArrowDownRight className="h-4 w-4 text-gold" aria-hidden="true" />
              </button>
            )}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#169C46] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#127D38]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-1.5 rounded-md border border-white/20 bg-[#111922] px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-gold"
            >
              <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>Call {SITE_INFO.phoneLocal}</span>
            </a>
          </div>
        </div>
        <p className="mt-3 border-t border-white/10 pt-3 text-[11px] leading-relaxed text-on-dark-muted">
          {ui.estimator.disclaimer}
        </p>
      </div>
    </div>
  );
}
