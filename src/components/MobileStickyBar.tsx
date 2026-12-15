"use client";

import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { buildWhatsAppHref, SITE_INFO } from "@/data/siteData";

export function MobileStickyBar() {
  return (
    <div
      aria-label="Quick contact actions"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-border-warm bg-[#18232E]/[0.98] px-3 py-2.5 shadow-[0_-4px_16px_rgba(17,25,34,0.18)] lg:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2.5">
        <a
          href={SITE_INFO.phoneHref}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/20 bg-[#111922] px-3 py-2.5 text-sm font-semibold text-white transition-all duration-150 active:scale-[0.98] active:bg-white/20"
        >
          <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
          <span>Call {SITE_INFO.phoneLocal}</span>
        </a>
        <a
          href={buildWhatsAppHref(
            `Hello ${SITE_INFO.name}, I would like a fast estimate for work in Dubai / UAE.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#169C46] px-3 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#127D38] active:scale-[0.98]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
