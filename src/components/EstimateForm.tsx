"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Phone, ShieldCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  buildWhatsAppHref,
  LEGACY_SERVICE_SLUG_MAP,
  SERVICES,
  SITE_INFO,
  type ServiceSlug,
} from "@/data/siteData";

const ENQUIRY_SERVICES = [
  "Room Partitions & Loft Beds",
  "Partition Removal & Storage",
  "Carpentry & Doors",
  "Painting & Wallpaper",
  "Electrical / AC / Plumbing",
  "Aluminium & Glass / CCTV",
  "General & Flat Maintenance",
  "Other",
] as const;

const SLUG_TO_SERVICE_LABEL: Record<ServiceSlug, (typeof ENQUIRY_SERVICES)[number]> = {
  "partitions-loft-beds": "Room Partitions & Loft Beds",
  "carpentry-doors": "Carpentry & Doors",
  "painting-wallpaper": "Painting & Wallpaper",
  "ac-mep-cctv": "Electrical / AC / Plumbing",
  "renovation-maintenance": "General & Flat Maintenance",
};

interface EstimateFormProps {
  defaultService?: ServiceSlug;
  defaultCity?: string;
  defaultBudgetRange?: string;
  prefilledNotes?: string;
  readUrlService?: boolean;
  formKey?: number;
  heading?: string;
  subheading?: string;
  darkSurface?: boolean;
}

const VALID_SLUGS = new Set<ServiceSlug>(SERVICES.map((s) => s.slug));

function resolveServiceSlug(rawParam: string | null): ServiceSlug | undefined {
  if (!rawParam) return undefined;
  if (VALID_SLUGS.has(rawParam as ServiceSlug)) {
    return rawParam as ServiceSlug;
  }
  return LEGACY_SERVICE_SLUG_MAP[rawParam];
}

function EstimateFormWithUrlParams(props: EstimateFormProps) {
  const searchParams = useSearchParams();
  const urlService = resolveServiceSlug(searchParams.get("service"));

  const effectiveService =
    props.formKey && props.formKey > 0
      ? (props.defaultService ?? "partitions-loft-beds")
      : (urlService ?? props.defaultService ?? "partitions-loft-beds");

  return (
    <EstimateFormBase
      {...props}
      key={`${props.formKey ?? 0}-${urlService ?? "none"}-${props.defaultCity ?? ""}`}
      defaultService={effectiveService}
    />
  );
}

export function EstimateForm(props: EstimateFormProps) {
  if (props.readUrlService) {
    return (
      <Suspense fallback={<EstimateFormBase {...props} />}>
        <EstimateFormWithUrlParams {...props} />
      </Suspense>
    );
  }

  return (
    <EstimateFormBase
      {...props}
      key={`${props.formKey ?? 0}-${props.defaultCity ?? ""}`}
    />
  );
}

function EstimateFormBase({
  defaultService = "partitions-loft-beds",
  defaultCity = "Dubai, UAE",
  defaultBudgetRange = "",
  prefilledNotes = "",
  heading = "Send a Quick WhatsApp Enquiry",
  subheading = "Fill in your name, phone number, and required work to open a pre-filled WhatsApp message directly with our team.",
  darkSurface = false,
}: EstimateFormProps) {
  const initialServiceLabel =
    SLUG_TO_SERVICE_LABEL[defaultService] ?? "Room Partitions & Loft Beds";
  const initialDetails = [
    prefilledNotes.trim(),
    defaultBudgetRange.trim() ? `Estimated scope: ${defaultBudgetRange.trim()}` : "",
    defaultCity && defaultCity !== "Dubai, UAE" ? `Area: ${defaultCity}` : "",
  ]
    .filter(Boolean)
    .join(" — ");

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceNeeded, setServiceNeeded] = useState<string>(initialServiceLabel);
  const [projectDetails, setProjectDetails] = useState(initialDetails);
  const [botField, setBotField] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [preparedHref, setPreparedHref] = useState("");

  const buildEnquiryHref = () => {
    const lines = [
      `Hello ${SITE_INFO.name}, I would like to enquire about a job in Dubai / UAE:`,
      fullName.trim() ? `• Full Name: ${fullName.trim()}` : null,
      phone.trim() ? `• Phone / WhatsApp: ${phone.trim()}` : null,
      `• Service Needed: ${serviceNeeded}`,
      projectDetails.trim()
        ? `• Project Details / Area: ${projectDetails.trim()}`
        : defaultCity
          ? `• Area: ${defaultCity}`
          : null,
    ]
      .filter(Boolean)
      .join("\n");

    return buildWhatsAppHref(lines);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!fullName.trim()) {
      setErrorMessage("Please enter your full name before sending on WhatsApp.");
      return;
    }
    if (!phone.trim()) {
      setErrorMessage(
        "Please enter your phone or WhatsApp number so our team can reach you."
      );
      return;
    }
    if (botField) {
      return;
    }

    setErrorMessage("");
    const href = buildEnquiryHref();
    setPreparedHref(href);
    window.open(href, "_blank", "noopener,noreferrer");
  };

  const directWhatsappHref = buildEnquiryHref();

  const labelClass = darkSurface
    ? "block text-xs font-semibold uppercase tracking-wide text-on-dark-muted"
    : "block text-xs font-semibold uppercase tracking-wide text-ink-muted";

  const fieldClass = darkSurface
    ? "mt-1.5 w-full rounded-md border border-white/20 bg-white/10 px-3.5 py-2.5 text-[15px] text-white placeholder:text-on-dark-muted/70 focus:border-gold focus:bg-white/15 focus:outline-none"
    : "mt-1.5 w-full rounded-md border border-border-warm bg-cream/60 px-3.5 py-2.5 text-[15px] text-ink placeholder:text-ink-muted/75 focus:border-gold focus:bg-white focus:outline-none";

  return (
    <div
      className={`rounded-2xl border p-6 shadow-sm sm:p-7 ${
        darkSurface
          ? "border-white/15 bg-navy text-white"
          : "border-[#18232E]/12 bg-surface text-ink"
      }`}
    >
      <div className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-hover">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            {SITE_INFO.licenseBadge}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
              darkSurface ? "bg-white/10 text-gold" : "bg-cream text-ink"
            }`}
          >
            {SITE_INFO.freeEstimatesOffer}
          </span>
        </div>

        <h3
          className={`mt-2 font-heading text-[22px] leading-[1.22] sm:text-[26px] ${
            darkSurface ? "text-white" : "text-ink"
          }`}
        >
          {heading}
        </h3>
        <p
          className={`mt-1.5 text-[14px] leading-[1.6] sm:text-[15px] ${
            darkSurface ? "text-on-dark-muted" : "text-ink-muted"
          }`}
        >
          {subheading}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <p className="hidden" aria-hidden="true">
          <label>
            Do not fill this out if you are human:
            <input
              name="bot-field"
              value={botField}
              onChange={(e) => setBotField(e.target.value)}
            />
          </label>
        </p>

        {errorMessage && (
          <div
            role="alert"
            className="rounded-md border border-red-300 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-800"
          >
            {errorMessage}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="est-name" className={labelClass}>
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="est-name"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errorMessage) setErrorMessage("");
              }}
              placeholder="Your full name"
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="est-phone" className={labelClass}>
              Phone / WhatsApp Number <span className="text-red-600">*</span>
            </label>
            <input
              id="est-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errorMessage) setErrorMessage("");
              }}
              placeholder="+971 52 709 1100"
              className={fieldClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="est-service" className={labelClass}>
            Service Needed
          </label>
          <select
            id="est-service"
            name="serviceNeeded"
            value={serviceNeeded}
            onChange={(e) => setServiceNeeded(e.target.value)}
            className={fieldClass}
          >
            {ENQUIRY_SERVICES.map((option) => (
              <option key={option} value={option} className="text-ink bg-white">
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="est-notes" className={labelClass}>
            Project Details / Area in Dubai or UAE (Optional)
          </label>
          <textarea
            id="est-notes"
            name="projectDetails"
            rows={3}
            value={projectDetails}
            onChange={(e) => setProjectDetails(e.target.value)}
            placeholder="e.g., Studio partition in Deira, loft bed in Dubai Marina, door repair in Sharjah..."
            className={fieldClass}
          />
        </div>

        <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
          <button
            type="submit"
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#169C46] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#127D38] active:scale-[0.98] sm:text-[15px]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Send Enquiry on WhatsApp</span>
          </button>

          <a
            href={directWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-md border px-4 py-2.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] ${
              darkSurface
                ? "border-white/25 bg-white/10 text-white hover:border-gold"
                : "border-border-warm bg-cream text-ink hover:border-gold"
            }`}
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#169C46]" />
            <span>Direct WhatsApp</span>
          </a>

          <a
            href={SITE_INFO.phoneHref}
            className={`inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-md border px-4 py-2.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] ${
              darkSurface
                ? "border-gold/50 bg-gold text-white hover:bg-gold-hover"
                : "border-[#18232E] bg-[#18232E] text-white hover:bg-navy-deep"
            }`}
          >
            <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <span>Call {SITE_INFO.phoneLocal}</span>
          </a>
        </div>

        {preparedHref && (
          <div
            role="status"
            className={`flex flex-wrap items-center justify-between gap-2 rounded-md border px-3.5 py-2.5 text-xs sm:text-sm ${
              darkSurface
                ? "border-[#25D366]/40 bg-[#25D366]/10 text-white"
                : "border-[#169C46]/30 bg-[#169C46]/8 text-ink"
            }`}
          >
            <span className="inline-flex items-center gap-1.5 font-medium">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-[#169C46]"
                aria-hidden="true"
              />
              WhatsApp enquiry ready.
            </span>
            <a
              href={preparedHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline hover:text-[#169C46]"
            >
              Open WhatsApp now
            </a>
          </div>
        )}
      </form>
    </div>
  );
}
