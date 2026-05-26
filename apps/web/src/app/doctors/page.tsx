import type { Metadata } from "next";

import { DoctorCard } from "@/components/shared/doctor-card";
import { Reveal } from "@/components/shared/motion";
import { PageHero } from "@/components/shared/page-hero";
import { doctors } from "@/data/site";

export const metadata: Metadata = {
  title: "Doctors",
  description: "Meet V Cure Hospitals doctors for diabetes care, metabolic health and general medicine.",
};

export default function DoctorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Doctors"
        title="Meet the physicians leading your care journey."
        description="Experienced diabetologists and metabolic physicians focused on patient-first treatment, accurate diagnosis and preventive healthcare."
      />
      <section className="bg-white py-16 sm:py-24">
        <div className="container-premium grid gap-6 lg:grid-cols-2">
          {doctors.map((doctor, index) => (
            <Reveal key={doctor.slug} delay={index * 0.08}>
              <DoctorCard doctor={doctor} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
