"use client";

import Link from "next/link";
import {
  Phone,
  MapPin,
  ShieldCheck,
  ArrowUpRight,
  Clock,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { buildWhatsAppHref, SITE_INFO } from "@/data/siteData";
import { getLocalizedSiteData } from "@/data/siteDataEs";
import { getUiStrings } from "@/data/uiStrings";
import { useLanguage } from "@/context/LanguageContext";
import { BrandLogo } from "@/components/BrandLogo";

export function Footer() {
  const { language } = useLanguage();
  const ui = getUiStrings(language);
  const { services, serviceAreas } = getLocalizedSiteData(language);

  return (
    <footer className="border-t border-white/10 bg-navy text-on-dark">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Positioning */}
          <div className="space-y-4">
            <div>
              <BrandLogo placement="footer" />
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-gold">
                {SITE_INFO.subtitle}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-on-dark-muted">
              {ui.footer.summary}
            </p>
            <a
              href={buildWhatsAppHref(
                `Hello ${SITE_INFO.name}, I would like to inquire about partitions, loft beds, or technical services in Dubai / UAE.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#25D366]/45 bg-[#25D366]/12 px-3 py-2 text-xs font-semibold text-[#5EE88E] transition-colors hover:bg-[#169C46] hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>WhatsApp: {SITE_INFO.phoneDisplay}</span>
            </a>
          </div>

          {/* Column 2: Core Service Categories (All 22 Services) */}
          <div>
            <h2 className="font-heading text-lg tracking-wider text-gold sm:text-xl">
              {ui.footer.servicesTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-on-dark-muted transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-1 font-medium text-gold transition-colors hover:text-white"
                >
                  <span>{ui.footer.exploreAllServices}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 md:group-hover:translate-x-[3px] md:group-hover:-translate-y-[3px]" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company & Service Areas */}
          <div>
            <h2 className="font-heading text-lg tracking-wider text-gold sm:text-xl">
              {ui.footer.companyTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed">
              <li>
                <Link
                  href="/projects"
                  className="text-on-dark-muted transition-colors hover:text-white"
                >
                  {ui.nav.projects}
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-on-dark-muted transition-colors hover:text-white"
                >
                  {ui.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href="/process"
                  className="text-on-dark-muted transition-colors hover:text-white"
                >
                  {ui.nav.process}
                </Link>
              </li>
              <li>
                <Link
                  href="/service-areas"
                  className="text-on-dark-muted transition-colors hover:text-white"
                >
                  {ui.nav.serviceAreas}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-on-dark-muted transition-colors hover:text-white"
                >
                  {ui.nav.contact}
                </Link>
              </li>
            </ul>
            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="flex items-start gap-2 text-xs text-on-dark-muted">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  {serviceAreas.map((a) => a.city).join(" • ")}
                </span>
              </p>
            </div>
          </div>

          {/* Column 4: Verified Contact, Phones & Hours */}
          <div>
            <h2 className="font-heading text-lg tracking-wider text-gold sm:text-xl">
              {ui.footer.contactTitle}
            </h2>
            <div className="mt-4 space-y-3 text-[15px] leading-relaxed">
              <div>
                <p className="text-xs uppercase tracking-wider text-on-dark-muted">
                  {ui.footer.leaderLabel}
                </p>
                <p className="font-semibold text-white">
                  {SITE_INFO.name}
                </p>
              </div>
              <a
                href={SITE_INFO.phoneHref}
                className="flex items-center gap-2 font-semibold text-white transition-colors hover:text-gold"
              >
                <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>
              <a
                href={SITE_INFO.secondaryPhoneHref}
                className="flex items-center gap-2 font-semibold text-white transition-colors hover:text-gold"
              >
                <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>{SITE_INFO.secondaryPhoneDisplay}</span>
              </a>
              <div className="flex items-start gap-2 text-xs text-on-dark-muted">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                <span>{SITE_INFO.serviceCoverage}</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-on-dark-muted">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <p>
                    {SITE_INFO.hours.weekdaysLabel}: {SITE_INFO.hours.weekdaysHours}
                  </p>
                  <p>
                    {SITE_INFO.hours.weekendLabel}: {SITE_INFO.hours.weekendHours}
                  </p>
                </div>
              </div>
              <a
                href={buildWhatsAppHref(
                  `Hello ${SITE_INFO.name}, I would like to book a site visit or request an estimate in Dubai / UAE.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#169C46] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#127D38]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{ui.footer.scheduleBtn}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-on-dark-muted sm:flex-row sm:items-center">
          <p>
            © 2026 {SITE_INFO.name}. {ui.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-white">
              <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {SITE_INFO.taglineShort}
            </span>
            <span>{SITE_INFO.serviceCoverage}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
