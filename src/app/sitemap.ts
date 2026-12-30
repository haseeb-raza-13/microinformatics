import type { MetadataRoute } from "next";
import { siteConfig } from "@/constants/site";
import { prisma } from "@/lib/prisma";
import { publicQuery } from "@/lib/public-query";

export const dynamic = "force-dynamic";

const paths = ["", "/courses", "/internships", "/events", "/chapters", "/about", ...(siteConfig.showTeam ? ["/team"] : []), "/partners", "/startup", "/services", "/blog", "/contact", "/verify", "/privacy", "/terms"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const found = await publicQuery(() => Promise.all([
    prisma.course.findMany({ where: { status: "PUBLISHED" }, select: { slug: true } }),
    prisma.service.findMany({ select: { slug: true } }),
    prisma.blogPost.findMany({ where: { status: "PUBLISHED" }, select: { slug: true } }),
  ]));
  const [courses, services, posts] = found ?? [[], [], []];
  return [
    ...paths,
    ...courses.map((c) => `/courses/${c.slug}`),
    ...services.map((s) => `/services/${s.slug}`),
    ...posts.map((p) => `/blog/${p.slug}`),
  ].map((path) => ({ url: `${siteConfig.url}${path}` }));
}
