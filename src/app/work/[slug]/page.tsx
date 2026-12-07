import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ButtonAnchor } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";
import { CaseSection } from "@/components/work/case-section";
import { SystemFlow } from "@/components/work/system-flow";
import { allCaseStudies, finpilot, type FinPilotCaseStudy, type Project } from "@/content/projects";
import { site } from "@/content/site";
import { baseOpenGraph, firstSentence } from "@/lib/seo";
import { ProjectJsonLd } from "@/components/seo/project-jsonld";

export function generateStaticParams() {
  return allCaseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = allCaseStudies.find((p) => p.slug === slug);
  if (!project) return {};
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

function isFinPilot(p: Project): p is FinPilotCaseStudy {
  return p.slug === finpilot.slug;
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = allCaseStudies.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project: Project = allCaseStudies[index];
  const next = allCaseStudies[(index + 1) % allCaseStudies.length];
  const fp = isFinPilot(project) ? project : null;
  const hasLinks = Boolean(fp || project.links.length || project.codeNote);

  const nav: { id: string; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "problem", label: "The problem" },
    { id: "built", label: "What I built" },
    ...(fp ? [{ id: "build-story", label: "How it was built" }] : []),
    { id: "how-it-works", label: "How it works" },
    ...(project.decisions.length ? [{ id: "decisions", label: "Decisions" }] : []),
    ...(fp ? [{ id: "status", label: "Status" }] : []),
    ...(hasLinks ? [{ id: "links", label: "Links" }] : []),
  ];

  return (
    <Container className="pt-12 pb-24">
      <ProjectJsonLd project={project} />
      <Link
        href="/#work"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors duration-150 hover:text-text"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        All work
      </Link>

      <header className="mt-10 max-w-[48rem]">
        <h1 className="font-display text-3xl font-medium tracking-[-0.04em] text-text sm:text-[4rem] sm:leading-none">
          {project.name}
        </h1>
        <p className="mt-4 text-lg text-muted">{project.tagline}</p>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs text-muted">
          <span>{project.kind}</span>
          <span>{project.status}</span>
        </div>
        {project.recognition ? (
          <p className="mt-3 flex items-start gap-2 text-sm text-text">
            <span aria-hidden="true" className="mt-[0.55rem] size-1.5 shrink-0 bg-signal" />
            {project.recognition}
          </p>
        ) : null}
        <ul aria-label="Stack" className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li key={s}>
              <Tag>{s}</Tag>
            </li>
          ))}
        </ul>
      </header>

      <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-8">
        <aside className="hidden lg:col-span-3 lg:block">
          <nav aria-label="On this page" className="sticky top-28">
            <ul className="space-y-2 border-l border-line">
              {nav.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    className="-ml-px block border-l border-transparent py-0.5 pl-4 text-sm text-muted transition-colors duration-150 hover:border-signal hover:text-text"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="space-y-14 lg:col-span-8 lg:col-start-5">
          <CaseSection id="overview" title="Overview">
            <p className="max-w-[65ch] text-muted">{project.summary}</p>
          </CaseSection>

          <CaseSection id="problem" title="The problem">
            <p className="max-w-[65ch] text-muted">{project.problem}</p>
          </CaseSection>

          <CaseSection id="built" title="What I built">
            <ul className="max-w-[65ch] space-y-3 text-muted">
              {project.contribution.map((c) => (
                <li key={c} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.7rem] size-1.5 shrink-0 border border-muted" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </CaseSection>

          {fp ? (
            <CaseSection id="build-story" title="How it was built">
              <div className="max-w-[65ch] space-y-4 text-muted">
                {fp.buildStory.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </CaseSection>
          ) : null}

          <CaseSection id="how-it-works" title="How it works">
            {fp ? <p className="mb-6 max-w-[65ch] text-text">{fp.pipelineNote}</p> : null}
            <SystemFlow project={project} />
          </CaseSection>

          {project.decisions.length ? (
            <CaseSection id="decisions" title="Decisions">
              <ul>
                {project.decisions.map((d) => (
                  <li key={d.title} className="border-t border-line py-5 first:border-t-0 first:pt-0">
                    <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-text">{d.title}</h3>
                    <p className="mt-2 max-w-[65ch] text-muted">{d.body}</p>
                  </li>
                ))}
              </ul>
            </CaseSection>
          ) : null}

          {fp ? (
            <CaseSection id="status" title="Status">
              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="font-display text-lg font-medium text-text">Working today</h3>
                  <ul className="mt-3 space-y-3 text-sm text-muted">
                    {fp.working.map((w) => (
                      <li key={w} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[0.5rem] size-1.5 shrink-0 bg-signal" />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-display text-lg font-medium text-text">Not built yet</h3>
                  <ul className="mt-3 space-y-3 text-sm text-muted">
                    {fp.notBuilt.map((w) => (
                      <li key={w} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[0.5rem] size-1.5 shrink-0 border border-line" />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="mt-8 max-w-[65ch] text-sm text-muted">{fp.tests}</p>
            </CaseSection>
          ) : null}

          {hasLinks ? (
          <CaseSection id="links" title="Links">
            {fp ? (
              <div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                  <ButtonAnchor href={fp.demo.href} variant="primary">
                    Open the demo
                    <ArrowUpRight aria-hidden="true" />
                  </ButtonAnchor>
                  <span className="text-xs text-muted">Synthetic data</span>
                </div>
                <p className="mt-4 max-w-[52ch] text-sm text-muted">{fp.demo.note}</p>
                <dl className="mt-5 inline-grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border border-line p-4 text-sm rounded-[4px]">
                  <dt className="col-span-2 text-text">Demo login</dt>
                  <dt className="text-muted">Email</dt>
                  <dd className="font-mono text-xs break-all text-text">{fp.demo.login}</dd>
                  <dt className="text-muted">Password</dt>
                  <dd className="font-mono text-xs break-all text-text">{fp.demo.password}</dd>
                </dl>
              </div>
            ) : null}
            {project.links.length ? (
              <ul className="space-y-3">
                {project.links.map((l) => (
                  <li key={l.href} className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <ButtonAnchor href={l.href}>
                      {l.label}
                      <ArrowUpRight aria-hidden="true" />
                    </ButtonAnchor>
                    {l.note ? <span className="text-xs text-muted">{l.note}</span> : null}
                  </li>
                ))}
              </ul>
            ) : null}
            {project.codeNote ? (
              <p className={`max-w-[52ch] text-sm text-muted ${fp || project.links.length ? "mt-5" : ""}`}>
                {project.codeNote}
              </p>
            ) : null}
          </CaseSection>
          ) : null}
        </div>
      </div>

      <Link
        href={`/work/${next.slug}`}
        className="group mt-24 block border-y border-line py-8 transition-colors duration-150 hover:bg-raised/40"
      >
        <span className="block text-sm text-muted">Next project</span>
        <span className="mt-1 block font-display text-3xl font-medium tracking-[-0.03em] text-text transition-colors duration-150 group-hover:text-signal">
          {next.name}
        </span>
        <span className="mt-2 block max-w-[52ch] text-muted">{next.tagline}</span>
      </Link>
    </Container>
  );
}
