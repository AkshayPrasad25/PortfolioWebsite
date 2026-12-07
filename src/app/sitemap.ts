import type { MetadataRoute } from "next";
import { allCaseStudies } from "@/content/projects";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/resume"), changeFrequency: "monthly", priority: 0.8 },
    ...allCaseStudies.map((p) => ({
      url: absoluteUrl(`/work/${p.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
