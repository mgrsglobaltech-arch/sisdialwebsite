import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Preview deployments on Vercel should not be indexed; only production is.
  const production = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";
  return {
    rules: production ? { userAgent: "*", allow: "/", disallow: ["/studio", "/api/"] } : { userAgent: "*", disallow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
