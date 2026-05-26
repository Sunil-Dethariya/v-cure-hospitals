import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { HoverLift } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";
import type { services } from "@/data/site";

type Service = (typeof services)[number];

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <HoverLift className="h-full">
      <article className="premium-card flex h-full flex-col rounded-2xl p-6 hover:border-cyan-200 hover:shadow-[0_24px_70px_rgba(13,92,145,0.14)]">
        <div className="mb-5 flex size-13 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B6AAE] to-[#17C4F3] text-white shadow-lg shadow-sky-900/10">
          <Icon className="size-6" />
        </div>
        <h3 className="text-xl font-semibold text-[#08283b]">{service.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{service.summary}</p>
        <Button asChild variant="ghost" className="mt-5 w-fit rounded-full px-0 text-[#0B6AAE] hover:bg-transparent hover:text-[#0D5C91]">
          <Link href={`/services/${service.slug}`}>
            Learn more <ArrowRight className="size-4" />
          </Link>
        </Button>
      </article>
    </HoverLift>
  );
}
