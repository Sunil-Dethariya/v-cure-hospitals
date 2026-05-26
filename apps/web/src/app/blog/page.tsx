import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PageHero } from "@/components/shared/page-hero";
import { Badge } from "@/components/ui/badge";
import { blogs } from "@/data/site";

export const metadata: Metadata = {
  title: "Health Blog",
  description: "Health awareness articles and tips from V Cure Hospitals.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Health Awareness"
        title="Simple, trustworthy health guidance for families."
        description="Read practical awareness articles on diabetes care, blood pressure, preventive healthcare and everyday wellness."
      />
      <section className="bg-white py-16 sm:py-24">
        <div className="container-premium grid gap-6 lg:grid-cols-3">
          {blogs.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="premium-card block overflow-hidden rounded-2xl">
              <div className="relative aspect-[4/3]">
                <Image src={post.image} alt={post.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
              </div>
              <div className="p-6">
                <Badge className="rounded-full bg-cyan-50 text-[#0B6AAE] hover:bg-cyan-50">{post.category}</Badge>
                <h2 className="mt-4 text-2xl font-semibold leading-tight text-[#08283b]">{post.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{post.excerpt}</p>
                <p className="mt-5 text-sm font-medium text-[#0B6AAE]">{post.readTime}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
