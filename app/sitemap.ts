import type { MetadataRoute } from "next";
import { courses } from "@/lib/content/courses";
import { services } from "@/lib/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const paths = [
    "",
    "/services",
    "/training",
    "/events",
    "/testimonials",
    "/questions",
    "/contact",
    "/quotation",
    "/register",
    "/about",
    ...services.map((service) => `/services/${service.slug}`),
    ...courses.map((course) => `/training/${course.slug}`),
  ];

  return paths.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.6,
  }));
}
