"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { CheckCircle2, Phone, ShieldCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { ProjectEstimator } from "@/components/ProjectEstimator";
import { EstimateForm } from "@/components/EstimateForm";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedSiteData } from "@/data/siteDataEs";
import { buildWhatsAppHref, SITE_INFO, type ServiceSlug } from "@/data/siteData";

interface ContactWorkspaceProps {
  directContactSlot?: ReactNode;
}

export function ContactWorkspace({ directContactSlot }: ContactWorkspaceProps) {
  const { language } = useLanguage();
  const { services } = getLocalizedSiteData(language);
  const [selectedService, setSelectedService] = useState<ServiceSlug>(
    "partitions-loft-beds"
  );
  const [selectedCity, setSelectedCity] = useState<string>("Dubai, UAE");
  const [budgetRange, setBudgetRange] = useState<string>("");
  const [prefilledNotes, setPrefilledNotes] = useState("");
  const [formKey, setFormKey] = useState(0);
  const formContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPrefillService = (event: Event) => {
      const detail = (event as CustomEvent<ServiceSlug>).detail;
      if (detail) {
        setSelectedService(detail);
        setFormKey((prev) => prev + 1);
      }
    };
    const onPrefillCity = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (detail) {
        setSelectedCity(detail);
        setFormKey((prev) => prev + 1);
      }
    };
    window.addEventListener("sbr-prefill-service", onPrefillService);
    window.addEventListener("sbr-prefill-city", onPrefillCity);
    return () => {
      window.removeEventListener("sbr-prefill-service", onPrefillService);
      window.removeEventListener("sbr-prefill-city", onPrefillCity);
    };
  }, []);

  const handleApplyToForm = (
    serviceSlug: ServiceSlug,
    summaryText: string,
    rangeLabel: string
  ) => {
    setSelectedService(serviceSlug);
    setBudgetRange(rangeLabel);
    setPrefilledNotes(summaryText);
    setFormKey((prev) => prev + 1);
    formContainerRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const activeServiceObj =
    services.find((s) => s.slug === selectedService) ?? services[0];

  const walkthroughWhatsappHref = buildWhatsAppHref(
    `Hello ${SITE_INFO.name}, I would like to schedule a site visit / quote for ${activeServiceObj.title} in ${selectedCity}.${prefilledNotes.trim() ? ` Scope note: ${prefilledNotes.trim()}` : ""}`
  );

  const walkthroughHighlights = [
    "On-site room measurement, tile/wall check & AC/electrical assessment.",
    "No-drilling partition options, storage builds & custom door sizing.",
    "Clear AED quote & fast 1–3 day turnaround across Dubai & All Over UAE.",
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-6">
          <ProjectEstimator onApplyToForm={handleApplyToForm} />
        </div>

        <div
          ref={formContainerRef}
          id="estimate-form"
          className="flex scroll-mt-28 flex-col gap-6 lg:col-span-6"
        >
          <EstimateForm
            defaultService={selectedService}
            defaultCity={selectedCity}
            defaultBudgetRange={budgetRange}
            prefilledNotes={prefilledNotes}
            formKey={formKey}
            readUrlService={true}
          />

          <div className="flex flex-1 flex-col justify-between rounded-2xl border border-[#18232E]/12 bg-[#FAF8F5] p-6 shadow-2xs">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-hover">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  What Your Site Visit Includes
                </span>
                <span className="rounded-full border border-[#18232E]/12 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-ink">
                  {SITE_INFO.serviceCoverage}
                </span>
              </div>

              <ul className="mt-4 space-y-2.5">
                {walkthroughHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-ink sm:text-sm"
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

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#18232E]/12 pt-4">
              <div className="text-xs text-ink-muted">
                <strong className="text-ink">{SITE_INFO.name}</strong> •{" "}
                {SITE_INFO.taglineShort}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={walkthroughWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#169C46] px-3.5 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#127D38]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  <span>Message WhatsApp</span>
                </a>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 rounded-md bg-navy px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-deep"
                >
                  <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>{SITE_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {directContactSlot}
    </div>
  );
}
