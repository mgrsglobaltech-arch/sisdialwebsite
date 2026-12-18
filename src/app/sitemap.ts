import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const PAGES: [string, number][] = [["", 1], ["/packages", 0.9], ["/franchise", 0.8], ["/contact", 0.8], ["/partners", 0.6], ["/clients", 0.6], ["/about", 0.6], ["/apps", 0.5], ["/privacy", 0.2], ["/terms", 0.2], ["/refund-policy", 0.3]];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(([path, priority]) => ({ url: `${SITE_URL}${path || "/"}`, changeFrequency: "weekly", priority }));
}
