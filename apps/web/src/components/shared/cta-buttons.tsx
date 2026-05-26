import Link from "next/link";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";

export function CtaButtons({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button asChild size={compact ? "default" : "lg"} className="rounded-full bg-[#0B6AAE] shadow-lg shadow-sky-900/15 hover:bg-[#0D5C91]">
        <Link href="/contact#appointment">
          <CalendarCheck className="size-4" />
          Book Appointment
        </Link>
      </Button>
      <Button asChild size={compact ? "default" : "lg"} variant="outline" className="rounded-full border-cyan-200 bg-white/80 text-[#0D5C91] hover:bg-cyan-50">
        <a href={siteConfig.whatsapp} target="_blank" rel="noreferrer">
          <MessageCircle className="size-4" />
          WhatsApp
        </a>
      </Button>
      <Button asChild size={compact ? "default" : "lg"} variant="ghost" className="rounded-full text-[#0D5C91] hover:bg-sky-50">
        <a href={`tel:${siteConfig.phones[0].replace(/\s/g, "")}`}>
          <Phone className="size-4" />
          Call Now
        </a>
      </Button>
    </div>
  );
}
