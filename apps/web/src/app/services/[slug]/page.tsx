import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, HelpCircle } from "lucide-react";

import { AppointmentCtaSection } from "@/components/sections/home-sections";
import { PageHero } from "@/components/shared/page-hero";
import { DoctorCard } from "@/components/shared/doctor-card";
import { doctors, services } from "@/data/site";

type ServiceDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return {
    title: service?.title ?? "Service",
    description: service?.summary,
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) notFound();

  return (
    <>
      <PageHero eyebrow="Service Detail" title={service.title} description={service.summary} />
      <section className="bg-white py-16 sm:py-24">
        <div className="container-premium grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl shadow-2xl shadow-sky-900/10">
              <Image src={service.image} alt={service.title} fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
            </div>
            <div className="mt-10">
              <h2 className="text-3xl font-semibold text-[#08283b]">Overview</h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">{service.summary}</p>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <InfoList title="Common Symptoms" items={service.symptoms} />
              <InfoList title="Treatment Approach" items={service.treatment} />
            </div>
          </div>
          <aside className="grid gap-6">
            <div className="glass-panel rounded-2xl p-6">
              <HelpCircle className="size-7 text-[#0B6AAE]" />
              <h3 className="mt-4 text-2xl font-semibold text-[#08283b]">FAQs</h3>
              {[
                "When should I consult a doctor?",
                "Do I need reports before visiting?",
                "Can I book follow-up care?",
              ].map((question) => (
                <div key={question} className="mt-4 rounded-xl bg-white/80 p-4">
                  <p className="font-medium text-[#08283b]">{question}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Our team will guide you based on symptoms, history and doctor recommendation.</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>
      <section className="bg-[#f5fbff] py-16 sm:py-24">
        <div className="container-premium">
          <h2 className="text-3xl font-semibold text-[#08283b]">Doctor Recommendations</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor.slug} doctor={doctor} />
            ))}
          </div>
        </div>
      </section>
      <AppointmentCtaSection />
    </>
  );
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="premium-card rounded-2xl p-6">
      <h3 className="text-xl font-semibold text-[#08283b]">{title}</h3>
      <div className="mt-4 grid gap-3">
        {items.map((item) => (
          <div key={item} className="flex gap-3 text-sm text-slate-700">
            <CheckCircle2 className="size-5 shrink-0 text-[#0B6AAE]" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
