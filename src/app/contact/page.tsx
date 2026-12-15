import type { Metadata } from "next";
import { ContactPageClient } from "@/components/pages/ContactPageClient";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Contact & WhatsApp Estimate | Dubai & All UAE",
  description:
    "Message Raad & Barq Technical Services L.L.C on WhatsApp (+971 52 709 1100) or call +971 54 762 0168 for a fast Dubai & UAE quote.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactPageClient />;
}
