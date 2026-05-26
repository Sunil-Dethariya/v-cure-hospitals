import Link from "next/link";
import Image from "next/image";
import { Camera, MapPin, Phone } from "lucide-react";

import { MapFrame } from "@/components/shared/map-frame";
import { doctors, navItems, services, siteConfig } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-sky-100 bg-[#f4fbff] pb-24 pt-16 lg:pb-10">
      <div className="container-premium">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr_0.9fr_1.1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <span className="relative block h-24 w-72">
                <Image src="/images/logo.png" alt="V Cure Hospitals logo" fill sizes="288px" className="object-contain" />
              </span>
            </Link>
            <p className="mt-4 text-sm font-medium text-[#0B6AAE]">Premium healthcare center</p>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-600">
              Trusted healthcare by experienced doctors with compassionate patient care in Ambawadi, Ahmedabad.
            </p>
            <div className="mt-5 flex flex-col gap-2 text-sm text-slate-700">
              {siteConfig.phones.map((phone) => (
                <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-[#0B6AAE]">
                  <Phone className="size-4" />
                  {phone}
                </a>
              ))}
              <a href={siteConfig.instagram} className="flex items-center gap-2 hover:text-[#0B6AAE]" target="_blank" rel="noreferrer">
                <Camera className="size-4" />
                V Cure Hospitals Instagram
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-[#08283b]">Quick Links</h3>
            <div className="mt-4 grid gap-3 text-sm">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="text-slate-600 hover:text-[#0B6AAE]">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-[#08283b]">Services</h3>
            <div className="mt-4 grid gap-3 text-sm">
              {services.slice(0, 7).map((service) => (
                <Link key={service.slug} href={`/services/${service.slug}`} className="text-slate-600 hover:text-[#0B6AAE]">
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-[#08283b]">Visit Us</h3>
            <p className="mt-4 flex gap-2 text-sm leading-7 text-slate-600">
              <MapPin className="mt-1 size-4 shrink-0 text-[#0B6AAE]" />
              {siteConfig.address}
            </p>
            <div className="mt-4 h-48 overflow-hidden rounded-2xl border border-sky-100">
              <MapFrame />
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-sky-100 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 V Cure Hospitals. All rights reserved.</p>
          <p>Doctors: {doctors.map((doctor) => doctor.name).join(" · ")}</p>
        </div>
      </div>
    </footer>
  );
}
