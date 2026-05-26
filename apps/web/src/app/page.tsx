import {
  AppointmentCtaSection,
  AwarenessSection,
  DoctorsSection,
  GallerySection,
  HomeHero,
  ServicesSection,
  TestimonialsSection,
  TrustedCareSection,
  WhyChooseSection,
} from "@/components/sections/home-sections";

export default function Home() {
  return (
    <>
      <HomeHero />
      <TrustedCareSection />
      <ServicesSection />
      <DoctorsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <AwarenessSection />
      <GallerySection />
      <AppointmentCtaSection />
    </>
  );
}
