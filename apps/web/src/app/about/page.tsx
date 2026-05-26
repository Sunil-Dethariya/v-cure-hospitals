import type { Metadata } from "next";
import Image from "next/image";
import { HeartHandshake, Target, Telescope } from "lucide-react";

import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/motion";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about V Cure Hospitals, our mission, vision and patient-first healthcare philosophy.",
};

export default function AboutPage() {
  const values = [
    { title: "Mission", icon: Target, text: "To make accurate, compassionate and preventive healthcare accessible for families in Ahmedabad." },
    { title: "Vision", icon: Telescope, text: "To become a trusted clinic where modern medicine and personal care move together." },
    { title: "Patient First", icon: HeartHandshake, text: "To listen carefully, explain clearly and support each patient beyond a single prescription." },
  ];

  return (
    <>
      <PageHero
        eyebrow="About V Cure"
        title="Premium healthcare shaped by trust, clarity and compassion."
        description="V Cure Hospitals is built around a simple belief: patients deserve expert diagnosis, warm communication and a care plan they can confidently follow."
      />
      <section className="bg-white py-16 sm:py-24">
        <div className="container-premium grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl shadow-sky-900/10">
              <Image
                src="/images/reception.png"
                alt="V Cure Hospitals reception"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading
              eyebrow="Our Story"
              title="A modern clinic experience for chronic care, prevention and family medicine."
              description="The clinic brings together diabetes care, metabolic health, general medicine and preventive consultation in a calm, hygienic and premium setting. Every interaction is designed to reduce anxiety and improve clarity."
            />
            <p className="mt-6 text-base leading-8 text-slate-600">
              Our doctors focus on understanding the person behind the reports. From lifestyle patterns to family history, each consultation is shaped around practical treatment, measurable progress and compassionate follow-up.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="bg-[#f5fbff] py-16 sm:py-24">
        <div className="container-premium grid gap-6 md:grid-cols-3">
          {values.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.08}>
                <div className="premium-card h-full rounded-2xl p-7">
                  <Icon className="size-8 text-[#0B6AAE]" />
                  <h2 className="mt-5 text-2xl font-semibold text-[#08283b]">{item.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
