import type { MetadataRoute } from "next";

import { blogs, doctors, services, siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/doctors", "/services", "/blog", "/contact", "/admin"];
  const dynamicRoutes = [
    ...doctors.map((doctor) => `/doctors/${doctor.slug}`),
    ...services.map((service) => `/services/${service.slug}`),
    ...blogs.map((post) => `/blog/${post.slug}`),
  ];

  return [...staticRoutes, ...dynamicRoutes].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
