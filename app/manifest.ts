import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Techstersol Logistics",
    short_name: "Techstersol",
    description: "Truck dispatch for owner-operators and small fleets across the lower 48.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B0F14",
    theme_color: "#F5A524",
    icons: [
      { src: "/brand/favicon-180.png", sizes: "180x180", type: "image/png" },
      { src: "/brand/favicon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
