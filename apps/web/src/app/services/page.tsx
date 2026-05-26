import type { Metadata } from "next";

import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/motion";
import { ServiceCard } from "@/components/shared/service-card";
import { services } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore diabetes care, general medicine, cardiology, gastroenterology, thyroid, hypertension and preventive healthcare services.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Complete care for diabetes, metabolic health and family medicine."
        description="Detailed consultation pathways for chronic care, preventive health and everyday medical needs."
      />
      <section className="bg-white py-16 sm:py-24">
        <div className="container-premium grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.04}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
