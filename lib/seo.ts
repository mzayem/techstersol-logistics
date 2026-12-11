import type { Metadata } from "next";

/** Open Graph + Twitter fields that mirror a page's title, description and path. */
export function social(title: string, description: string, path: string): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: { title, description, url: path, type: "website", siteName: "Techstersol Logistics", locale: "en_US" },
    twitter: { card: "summary_large_image", title, description },
  };
}
