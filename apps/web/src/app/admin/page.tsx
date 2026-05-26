import type { Metadata } from "next";
import { Activity, LockKeyhole, Search } from "lucide-react";

import { PageHero } from "@/components/shared/page-hero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { adminModules } from "@/data/site";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Admin dashboard frontend for appointments, blogs, testimonials, doctors, services and gallery management.",
};

export default function AdminPage() {
  return (
    <>
      <PageHero
        eyebrow="Admin Panel"
        title="Healthcare CMS and operations dashboard."
        description="Frontend-ready admin area for appointment management, blog publishing, testimonials, doctor profiles, services and gallery uploads."
      />
      <section className="bg-[#f5fbff] py-16 sm:py-24">
        <div className="container-premium">
          <div className="glass-panel mb-8 flex flex-col gap-4 rounded-2xl p-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold text-[#0B6AAE]">
                <LockKeyhole className="size-4" />
                Secure admin authentication will connect in backend phase
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-[#08283b]">Operations Overview</h2>
            </div>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <Input className="h-11 rounded-full bg-white pl-10" placeholder="Search records" />
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {adminModules.map((module) => {
              const Icon = module.icon;
              return (
                <div key={module.title} className="premium-card rounded-2xl p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-cyan-50 text-[#0B6AAE]">
                      <Icon className="size-6" />
                    </div>
                    <span className="text-3xl font-semibold text-[#0B6AAE]">{module.count}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-[#08283b]">{module.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{module.text}</p>
                  <Button variant="outline" className="mt-5 w-full rounded-full border-sky-200 text-[#0D5C91]">
                    Manage {module.title}
                  </Button>
                </div>
              );
            })}
          </div>
          <div className="mt-8 rounded-2xl border border-sky-100 bg-white p-6">
            <p className="flex items-center gap-2 text-sm font-semibold text-[#0B6AAE]">
              <Activity className="size-4" />
              Recent appointment activity
            </p>
            <div className="mt-5 grid gap-3">
              {["New diabetes consultation request", "Follow-up slot requested with Dr. Parth Patel", "Preventive health inquiry from contact form"].map((item) => (
                <div key={item} className="rounded-xl bg-sky-50 p-4 text-sm text-slate-700">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
