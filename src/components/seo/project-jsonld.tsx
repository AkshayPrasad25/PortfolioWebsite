import type { Project } from "@/content/projects";
import { site } from "@/content/site";
import { absoluteUrl, jsonLdString } from "@/lib/seo";

/**
 * schema.org CreativeWork for a case study page. Describes the project, not a
 * product listing: no ratings, prices or download counts. Facts from content only.
 */
export function ProjectJsonLd({ project }: { project: Project }) {
  const url = absoluteUrl(`/work/${project.slug}`);
  const repo = project.links.find((l) => l.href.startsWith("https://github.com/"));

  const data = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#project`,
    name: project.name,
    headline: project.tagline,
    description: project.summary,
    url,
    image: absoluteUrl(`/work/${project.slug}/opengraph-image`),
    keywords: project.stack.join(", "),
    creativeWorkStatus: project.status,
    author: { "@type": "Person", "@id": absoluteUrl("/#person"), name: site.name, url: absoluteUrl("/") },
    ...(repo ? { isBasedOn: { "@type": "SoftwareSourceCode", codeRepository: repo.href } } : {}),
    ...(project.recognition ? { award: project.recognition } : {}),
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />;
}
