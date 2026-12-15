"use client";

import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { buildWhatsAppHref, SITE_INFO } from "@/data/siteData";

export function WhatsAppWidget() {
  return (
    <div className="fixed bottom-20 right-4 z-40 sm:right-6 lg:bottom-6 lg:right-6">
      <a
        href={buildWhatsAppHref(
          `Hello ${SITE_INFO.name}, I would like to inquire about partitions, loft beds, or technical services in Dubai / UAE.`
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_26px_rgba(22,156,70,0.42)] ring-2 ring-white/90 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1EB856] hover:shadow-[0_12px_32px_rgba(22,156,70,0.55)] active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/50"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
