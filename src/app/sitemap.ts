import type { MetadataRoute } from "next";
import { siteConfig } from "@/constants/site";

const paths = ["", "/courses", "/internships", "/events", "/chapters", "/about", "/team", "/partners", "/startup", "/services", "/blog", "/contact", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${siteConfig.url}${path}` }));
}
