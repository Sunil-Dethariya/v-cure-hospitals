import Link from "next/link";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";

import { siteConfig } from "@/data/site";

export function FloatingActions() {
  return (
    <>
      <a
        href={siteConfig.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp V Cure Hospitals"
        className="fixed bottom-24 right-5 z-40 hidden size-14 items-center justify-center rounded-full bg-[#19c37d] text-white shadow-2xl shadow-emerald-900/25 transition hover:scale-105 md:flex"
      >
        <MessageCircle className="size-6" />
      </a>

      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-sky-100 bg-white/95 text-xs font-semibold text-[#0D5C91] shadow-[0_-12px_40px_rgba(13,92,145,0.12)] backdrop-blur md:hidden">
        <a href={`tel:${siteConfig.phones[0].replace(/\s/g, "")}`} className="flex flex-col items-center gap-1 py-3">
          <Phone className="size-5" />
          Call
        </a>
        <a href={siteConfig.whatsapp} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 border-x border-sky-100 py-3">
          <MessageCircle className="size-5" />
          WhatsApp
        </a>
        <Link href="/contact#appointment" className="flex flex-col items-center gap-1 py-3">
          <CalendarCheck className="size-5" />
          Appointment
        </Link>
      </div>
    </>
  );
}
