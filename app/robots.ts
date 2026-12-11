import type { MetadataRoute } from "next";
import { getSettings } from "@/lib/settings";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { siteUrl } = await getSettings();
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/brand", "/api/"] }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
