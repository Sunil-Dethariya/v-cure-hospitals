import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Award, CalendarCheck, Clock } from "lucide-react";

import { CtaButtons } from "@/components/shared/cta-buttons";
import { PageHero } from "@/components/shared/page-hero";
import { doctors } from "@/data/site";

type DoctorProfilePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return doctors.map((doctor) => ({ slug: doctor.slug }));
}

export async function generateMetadata({ params }: DoctorProfilePageProps): Promise<Metadata> {
  const { slug } = await params;
  const doctor = doctors.find((item) => item.slug === slug);
  return {
    title: doctor?.name ?? "Doctor Profile",
    description: doctor?.description,
  };
}

export default async function DoctorProfilePage({ params }: DoctorProfilePageProps) {
  const { slug } = await params;
  const doctor = doctors.find((item) => item.slug === slug);

  if (!doctor) notFound();

  return (
    <>
      <PageHero eyebrow="Doctor Profile" title={doctor.name} description={doctor.description} />
      <section className="bg-white py-16 sm:py-24">
        <div className="container-premium grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="premium-card overflow-hidden rounded-3xl">
            <div className="relative aspect-[4/4.4]">
              <Image src={doctor.image} alt={doctor.name} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover object-top" />
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#0B6AAE]">{doctor.specialization}</p>
            <h2 className="mt-3 text-4xl font-semibold text-[#08283b]">{doctor.qualification}</h2>
            <p className="mt-3 text-lg text-slate-600">{doctor.extra}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Info icon={Clock} title="Experience" text={doctor.experience} />
              <Info icon={CalendarCheck} title="Consultation" text={doctor.availability} />
            </div>
            <div className="mt-8">
              <h3 className="text-2xl font-semibold text-[#08283b]">Achievements & Focus</h3>
              <div className="mt-4 grid gap-3">
                {doctor.achievements.map((item) => (
                  <div key={item} className="flex gap-3 rounded-2xl bg-sky-50 p-4 text-sm text-slate-700">
                    <Award className="size-5 shrink-0 text-[#0B6AAE]" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8">
              <CtaButtons />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Info({ icon: Icon, title, text }: { icon: typeof Clock; title: string; text: string }) {
  return (
    <div className="premium-card rounded-2xl p-5">
      <Icon className="size-6 text-[#0B6AAE]" />
      <h3 className="mt-3 font-semibold text-[#08283b]">{title}</h3>
      <p className="mt-1 text-sm text-slate-600">{text}</p>
    </div>
  );
}
