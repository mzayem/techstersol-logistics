import type { MetadataRoute } from "next";
import { equipment } from "@/lib/equipment";
import { getSettings } from "@/lib/settings";

const pages = ["", "/services", "/about", "/dispatch-fit", "/contact", "/faq", "/privacy-policy"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { siteUrl } = await getSettings();
  const paths = [...pages, ...equipment.map((e) => `/services/${e.slug}`)];
  return paths.map((p) => ({
    url: `${siteUrl}${p}`,
    changeFrequency: p === "" ? "weekly" : "monthly",
    priority: p === "" ? 1 : p === "/dispatch-fit" ? 0.9 : 0.7,
  }));
}
