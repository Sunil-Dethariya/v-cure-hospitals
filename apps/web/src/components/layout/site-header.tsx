"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navItems, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-sky-100/70 bg-white/85 backdrop-blur-xl">
      <div className="container-premium flex h-24 items-center justify-between gap-4">
        <Link href="/" className="flex items-center" aria-label="V Cure Hospitals home">
          <span className="relative block h-20 w-48 sm:w-60">
            <Image src="/images/logo.png" alt="V Cure Hospitals logo" fill sizes="(max-width: 640px) 192px, 240px" className="object-contain" priority />
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-sky-50 hover:text-[#0B6AAE]",
                pathname === item.href && "bg-sky-50 text-[#0B6AAE]",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild variant="outline" className="rounded-full border-sky-200 text-[#0D5C91]">
            <a href={`tel:${siteConfig.phones[0].replace(/\s/g, "")}`}>
              <Phone className="size-4" />
              Emergency
            </a>
          </Button>
          <Button asChild className="rounded-full bg-[#0B6AAE] hover:bg-[#0D5C91]">
            <Link href="/contact#appointment">Book Appointment</Link>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger
            render={
              <Button variant="outline" size="icon" className="rounded-full border-sky-200 lg:hidden" aria-label="Open menu" />
            }
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent className="w-[88vw] border-sky-100 bg-white p-6">
            <SheetTitle className="sr-only">Main navigation</SheetTitle>
            <Link href="/" className="mb-8 flex items-center gap-3">
              <span className="relative block h-20 w-60">
                <Image src="/images/logo.png" alt="V Cure Hospitals logo" fill sizes="240px" className="object-contain" />
              </span>
            </Link>
            <div className="grid gap-2">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-xl px-4 py-3 text-base font-medium text-slate-700 hover:bg-sky-50">
                  {item.label}
                </Link>
              ))}
            </div>
            <Button asChild className="mt-8 w-full rounded-full bg-[#0B6AAE] hover:bg-[#0D5C91]">
              <Link href="/contact#appointment">Book Appointment</Link>
            </Button>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
