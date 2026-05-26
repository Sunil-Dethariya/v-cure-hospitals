import Image from "next/image";
import Link from "next/link";
import { Clock, HeartHandshake, Star, Stethoscope } from "lucide-react";

import { AppointmentForm } from "@/components/forms/appointment-form";
import { CtaButtons } from "@/components/shared/cta-buttons";
import { DoctorCard } from "@/components/shared/doctor-card";
import { Reveal } from "@/components/shared/motion";
import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceCard } from "@/components/shared/service-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { blogs, doctors, gallery, services, testimonials, whyChoose } from "@/data/site";

export function HomeHero() {
  return (
    <section className="medical-gradient relative overflow-hidden pt-36 pb-16 sm:pt-40 lg:pb-24">
      <div className="absolute right-12 top-36 hidden rounded-2xl border border-sky-100 bg-white/70 p-4 shadow-xl shadow-sky-900/10 backdrop-blur lg:block">
        <HeartHandshake className="size-6 text-[#0B6AAE]" />
      </div>
      <div className="container-premium grid items-center gap-12 lg:grid-cols-[1fr_0.95fr]">
        <Reveal>
          <Badge className="rounded-full border-cyan-100 bg-white/80 px-4 py-1.5 text-[#0D5C91] shadow-sm hover:bg-white">
            Premium Medical Clinic in Ambawadi
          </Badge>
          <h1 className="mt-6 max-w-4xl font-heading text-5xl font-semibold leading-[1.04] text-[#08283b] sm:text-6xl lg:text-7xl">
            Advanced Healthcare With Personal Care
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Trusted diabetes, metabolic health and family medicine care by experienced doctors who combine accurate diagnosis with compassionate guidance.
          </p>
          <div className="mt-8">
            <CtaButtons />
          </div>
          <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
            {[
              ["2", "Expert Doctors"],
              ["7+", "Core Services"],
              ["24/7", "Support Access"],
            ].map(([count, label]) => (
              <div key={label} className="rounded-2xl border border-white/80 bg-white/70 p-4 text-center shadow-sm backdrop-blur">
                <p className="text-2xl font-semibold text-[#0B6AAE]">{count}</p>
                <p className="mt-1 text-xs font-medium text-slate-600">{label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-cyan-200/50 to-sky-100/50 blur-2xl" />
            <div className="glass-panel relative overflow-hidden rounded-[2rem] p-4">
              <div className="relative aspect-[4/4.2] overflow-hidden rounded-[1.5rem] bg-sky-50">
                <Image
                  src="/images/hero-hospital.png"
                  alt="V Cure Hospitals care environment"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="absolute bottom-8 left-8 right-8 rounded-2xl border border-white/80 bg-white/90 p-4 shadow-xl backdrop-blur">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-cyan-50 text-[#0B6AAE]">
                    <Stethoscope className="size-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#08283b]">Doctor-led care plans</p>
                    <p className="text-sm text-slate-600">Diagnosis, treatment and follow-up in one calm journey.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function TrustedCareSection() {
  const items = [
    "Compassionate healthcare",
    "Personalized care",
    "Trusted diagnosis",
    "Family healthcare approach",
  ];

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-premium grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <Reveal>
          <SectionHeading
            eyebrow="Trusted Healthcare"
            title="Care that feels clear, calm and personally guided."
            description="V Cure Hospitals is designed for families who want thoughtful medical advice, reliable follow-ups and a clinic experience that feels safe from the first conversation."
          />
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((item, index) => (
            <Reveal key={item} delay={index * 0.05}>
              <Card className="premium-card rounded-2xl">
                <CardContent className="p-6">
                  <Clock className="mb-4 size-6 text-[#17C4F3]" />
                  <h3 className="text-lg font-semibold text-[#08283b]">{item}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Practical, doctor-led guidance built around your reports, symptoms and long-term health.
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="bg-[#f5fbff] py-16 sm:py-24">
      <div className="container-premium">
        <Reveal>
          <SectionHeading
            centered
            eyebrow="Our Services"
            title="Premium care across everyday and chronic health needs."
            description="From diabetes and metabolic health to preventive checkups, every service is structured for clarity, comfort and continuity."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.03}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DoctorsSection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-premium">
        <Reveal>
          <SectionHeading
            eyebrow="Our Doctors"
            title="Experienced physicians for diabetes, metabolic health and family medicine."
            description="Meet the doctors leading V Cure Hospitals with patient-first diagnosis, prevention and long-term healthcare support."
          />
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {doctors.map((doctor, index) => (
            <Reveal key={doctor.slug} delay={index * 0.08}>
              <DoctorCard doctor={doctor} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseSection() {
  return (
    <section className="medical-gradient py-16 sm:py-24">
      <div className="container-premium">
        <Reveal>
          <SectionHeading
            centered
            eyebrow="Why Choose Us"
            title="Designed around trust, hygiene, diagnosis and continuity."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.04}>
                <div className="glass-panel h-full rounded-2xl p-6">
                  <Icon className="size-7 text-[#0B6AAE]" />
                  <h3 className="mt-5 text-lg font-semibold text-[#08283b]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-premium">
        <Reveal>
          <SectionHeading centered eyebrow="Patient Stories" title="Real trust built through careful listening." />
        </Reveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {testimonials.map((review, index) => (
            <Reveal key={review.name} delay={index * 0.08}>
              <Card className="premium-card h-full rounded-2xl">
                <CardContent className="p-6">
                  <div className="mb-5 flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star key={starIndex} className="size-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-base leading-7 text-slate-700">“{review.text}”</p>
                  <p className="mt-5 font-semibold text-[#08283b]">{review.name}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AwarenessSection() {
  return (
    <section className="bg-[#f5fbff] py-16 sm:py-24">
      <div className="container-premium">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading eyebrow="Health Awareness" title="Doctor-guided health tips for everyday prevention." />
          </Reveal>
          <Button asChild variant="outline" className="w-fit rounded-full border-sky-200 text-[#0D5C91]">
            <Link href="/blog">View all articles</Link>
          </Button>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {blogs.map((post, index) => (
            <Reveal key={post.slug} delay={index * 0.08}>
              <Link href={`/blog/${post.slug}`} className="premium-card block overflow-hidden rounded-2xl">
                <div className="relative aspect-[4/3]">
                  <Image src={post.image} alt={post.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <Badge className="rounded-full bg-cyan-50 text-[#0B6AAE] hover:bg-cyan-50">{post.category}</Badge>
                  <h3 className="mt-4 text-xl font-semibold leading-snug text-[#08283b]">{post.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{post.excerpt}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GallerySection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-premium">
        <Reveal>
          <SectionHeading centered eyebrow="Clinic Gallery" title="A calm, hygienic and modern healthcare environment." />
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.map((image, index) => (
            <Reveal key={image} delay={index * 0.05}>
              <div className="relative aspect-[4/3.5] overflow-hidden rounded-2xl bg-sky-50 shadow-lg shadow-sky-900/10 lg:aspect-[4/4.6]">
                <Image src={image} alt="V Cure Hospitals clinic environment" fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover object-center transition duration-500 hover:scale-105" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AppointmentCtaSection() {
  return (
    <section id="appointment" className="medical-gradient py-16 sm:py-24">
      <div className="container-premium grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <Reveal>
          <SectionHeading
            eyebrow="Book Appointment"
            title="Start with a calm consultation and a clear care plan."
            description="Choose your preferred doctor, service and date. Our team will coordinate your visit and help you with the next steps."
          />
          <div className="mt-8">
            <CtaButtons compact />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="glass-panel rounded-2xl p-5 sm:p-8">
            <AppointmentForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
