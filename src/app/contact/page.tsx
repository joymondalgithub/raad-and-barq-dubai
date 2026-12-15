import type { Metadata } from "next";
import { ContactPageClient } from "@/components/pages/ContactPageClient";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Contact & WhatsApp Estimate | Dubai & All UAE",
  description:
    "Message Raad & Barq Technical Services L.L.C on WhatsApp or call 0527091100 for a fast Dubai & UAE quote.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactPageClient />;
}
