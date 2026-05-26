import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AppointmentCtaSection } from "@/components/sections/home-sections";
import { Badge } from "@/components/ui/badge";
import { blogs } from "@/data/site";

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogs.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogs.find((item) => item.slug === slug);
  return {
    title: post?.title ?? "Health Blog",
    description: post?.excerpt,
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = blogs.find((item) => item.slug === slug);

  if (!post) notFound();

  return (
    <>
      <article className="bg-white pt-36">
        <div className="container-premium max-w-4xl py-12">
          <Badge className="rounded-full bg-cyan-50 text-[#0B6AAE] hover:bg-cyan-50">{post.category}</Badge>
          <h1 className="mt-5 text-4xl font-semibold leading-tight text-[#08283b] sm:text-6xl">{post.title}</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">{post.excerpt}</p>
          <p className="mt-4 text-sm font-medium text-[#0B6AAE]">{post.readTime}</p>
        </div>
        <div className="container-premium">
          <div className="relative aspect-[16/8] overflow-hidden rounded-3xl">
            <Image src={post.image} alt={post.title} fill priority sizes="100vw" className="object-cover" />
          </div>
        </div>
        <div className="container-premium max-w-3xl py-12 text-lg leading-8 text-slate-700">
          <p>
            Health improvement usually starts with small, repeatable decisions. Regular consultation, timely reports and consistent follow-up help detect risks earlier and make treatment easier to follow.
          </p>
          <p className="mt-6">
            At V Cure Hospitals, our doctors encourage patients to ask questions, understand their reports and build realistic daily habits around food, movement, sleep and medication.
          </p>
          <div className="mt-8 rounded-2xl bg-sky-50 p-6 text-base">
            <p className="font-semibold text-[#08283b]">Related articles</p>
            <div className="mt-3 grid gap-2">
              {blogs.filter((item) => item.slug !== post.slug).map((item) => (
                <Link key={item.slug} href={`/blog/${item.slug}`} className="text-[#0B6AAE] hover:underline">
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
      <AppointmentCtaSection />
    </>
  );
}
