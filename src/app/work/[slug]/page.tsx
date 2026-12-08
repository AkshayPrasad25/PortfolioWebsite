import type { Metadata } from "next";
import { Suspense, ViewTransition } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageTransition, NAV_BACK } from "@/components/motion";
import { allCaseStudies } from "@/content/projects";
import { site } from "@/content/site";
import { baseOpenGraph, firstSentence } from "@/lib/seo";
import { CaseStudy } from "./case-study";
import { CaseStudySkeleton } from "./case-study-skeleton";

export function generateStaticParams() {
  return allCaseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = allCaseStudies.find((p) => p.slug === slug);
  // Unknown slugs stream the not-found UI after a 200 shell, so they get their own title and noindex.
  if (!project) return { title: "Project not found", robots: { index: false, follow: false } };
  const path = `/work/${project.slug}`;
  const title = `${project.name}, a case study by ${site.name}`;
  return {
    title: project.name,
    description: `${project.tagline} ${firstSentence(project.summary)}`,
    alternates: { canonical: path },
    openGraph: {
      ...baseOpenGraph,
      type: "article",
      url: path,
      title,
      description: project.tagline,
      authors: [site.name],
      tags: project.stack,
    },
    twitter: { card: "summary_large_image", title, description: project.tagline },
  };
}

/**
 * Never awaits `params` here: the URL-dependent part lives in <CaseStudy>, inside Suspense, so the
 * App Shell (back link, skeleton) is shared by every link to this route.
 */
export default function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <Container className="pt-12 pb-24">
      <PageTransition>
        <Link
          href="/#work"
          transitionTypes={NAV_BACK}
          className="group -my-2.5 inline-flex items-center gap-2 py-2.5 text-sm text-muted transition-colors duration-150 hover:text-text"
        >
          <ArrowLeft
            aria-hidden="true"
            className="size-4 transition-transform duration-150 group-hover:-translate-x-0.5 motion-reduce:transition-none"
          />
          All work
        </Link>
        <Suspense
          fallback={
            <ViewTransition exit="skeleton-exit" default="none">
              <CaseStudySkeleton />
            </ViewTransition>
          }
        >
          <ViewTransition enter="reveal-enter" default="none">
            <CaseStudy params={params} />
          </ViewTransition>
        </Suspense>
      </PageTransition>
    </Container>
  );
}
