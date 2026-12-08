import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { siteDescription } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: siteDescription,
    start_url: "/",
    display: "browser",
    background_color: "#080B0D",
    theme_color: "#080B0D",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
