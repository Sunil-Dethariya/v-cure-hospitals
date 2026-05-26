import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";

import { AppointmentForm } from "@/components/forms/appointment-form";
import { ContactForm } from "@/components/forms/contact-form";
import { MapFrame } from "@/components/shared/map-frame";
import { PageHero } from "@/components/shared/page-hero";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact V Cure Hospitals in Ambawadi, Ahmedabad for appointments, WhatsApp, call support and clinic location.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Book a consultation or reach our care team."
        description="Call, WhatsApp or send an inquiry. Our team will help you choose the right doctor, service and appointment slot."
      />
      <section className="bg-white py-16 sm:py-24">
        <div className="container-premium grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="grid gap-5">
            <Info icon={MapPin} title="Address" text={siteConfig.address} />
            <Info icon={Clock} title="Clinic Timings" text="Monday to Saturday, 10:00 AM to 7:00 PM" />
            <Info icon={Phone} title="Emergency Support" text={siteConfig.phones.join(" / ")} />
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild className="rounded-full bg-[#0B6AAE] hover:bg-[#0D5C91]">
                <a href={`tel:${siteConfig.phones[0].replace(/\s/g, "")}`}>
                  <Phone className="size-4" />
                  Call Now
                </a>
              </Button>
              <Button asChild variant="outline" className="rounded-full border-cyan-200 text-[#0D5C91]">
                <a href={siteConfig.whatsapp} target="_blank" rel="noreferrer">
                  <MessageCircle className="size-4" />
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>
          <div className="glass-panel overflow-hidden rounded-3xl p-3">
            <MapFrame />
          </div>
        </div>
      </section>
      <section id="appointment" className="medical-gradient py-16 sm:py-24">
        <div className="container-premium grid gap-8 lg:grid-cols-2">
          <div className="glass-panel rounded-2xl p-6 sm:p-8">
            <h2 className="text-3xl font-semibold text-[#08283b]">Book Appointment</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">Select your doctor, service and preferred visit date.</p>
            <div className="mt-6">
              <AppointmentForm />
            </div>
          </div>
          <div className="glass-panel rounded-2xl p-6 sm:p-8">
            <h2 className="text-3xl font-semibold text-[#08283b]">Send Inquiry</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">For general questions, second opinions or clinic coordination.</p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Info({ icon: Icon, title, text }: { icon: typeof MapPin; title: string; text: string }) {
  return (
    <div className="premium-card rounded-2xl p-6">
      <Icon className="size-6 text-[#0B6AAE]" />
      <h2 className="mt-4 text-xl font-semibold text-[#08283b]">{title}</h2>
      <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
    </div>
  );
}
