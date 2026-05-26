import { CtaButtons } from "@/components/shared/cta-buttons";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="medical-gradient border-b border-sky-100 pt-36 pb-16 sm:pb-20">
      <div className="container-premium">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#0B6AAE]">{eyebrow}</p>
          <h1 className="mt-4 font-heading text-4xl font-semibold leading-tight text-[#08283b] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{description}</p>
          <div className="mt-8">
            <CtaButtons compact />
          </div>
        </div>
      </div>
    </section>
  );
}
