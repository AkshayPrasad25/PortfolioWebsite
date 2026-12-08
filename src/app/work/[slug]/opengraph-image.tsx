import { notFound } from "next/navigation";
import { allCaseStudies } from "@/content/projects";
import { site } from "@/content/site";
import { renderOgImage, ogSize } from "@/lib/og";

export const alt = `Project case study by ${site.name}`;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return allCaseStudies.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = allCaseStudies.find((p) => p.slug === slug);
  if (!project) notFound();
  return renderOgImage({ eyebrow: site.name, title: project.name, subtitle: project.tagline, titleSize: 88 });
}
