import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { doctors } from "@/data/site";

type Doctor = (typeof doctors)[number];

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <article className="premium-card overflow-hidden rounded-2xl">
      <div className="relative aspect-[4/3.35] overflow-hidden bg-gradient-to-b from-sky-50 to-white">
        <Image
          src={doctor.image}
          alt={`${doctor.name}, ${doctor.specialization}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-top transition duration-500 hover:scale-105"
        />
        <Badge className="absolute left-4 top-4 rounded-full bg-white/90 text-[#0B6AAE] backdrop-blur">
          <CheckCircle2 className="size-3.5" />
          {doctor.availability}
        </Badge>
      </div>
      <div className="p-6">
        <p className="text-sm font-medium text-[#0B6AAE]">{doctor.specialization}</p>
        <h3 className="mt-2 text-2xl font-semibold text-[#08283b]">{doctor.name}</h3>
        <p className="mt-2 text-sm font-medium text-slate-700">{doctor.qualification}</p>
        <p className="mt-3 text-sm leading-6 text-slate-600">{doctor.description}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button asChild className="rounded-full bg-[#0B6AAE] hover:bg-[#0D5C91]">
            <Link href="/contact#appointment">
              <CalendarCheck className="size-4" />
              Appointment
            </Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full border-sky-200 text-[#0D5C91]">
            <Link href={`/doctors/${doctor.slug}`}>View Profile</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
