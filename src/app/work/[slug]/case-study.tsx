import { ViewTransition } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { ButtonAnchor } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";
import { NAV_FORWARD, TraceLine } from "@/components/motion";
import { CaseSection } from "@/components/work/case-section";
import { CaseNav, CaseNavMobile } from "@/components/work/case-nav";
import { CopyButton } from "@/components/work/copy-button";
import { SystemFlow } from "@/components/work/system-flow";
import { allCaseStudies, finpilot, type FinPilotCaseStudy, type Project } from "@/content/projects";
import { ProjectJsonLd } from "@/components/seo/project-jsonld";

function isFinPilot(p: Project): p is FinPilotCaseStudy {
  return p.slug === finpilot.slug;
}

async function getCaseStudy(slug: string) {
  "use cache";
  const index = allCaseStudies.findIndex((p) => p.slug === slug);
  if (index === -1) return null;
  return { project: allCaseStudies[index], next: allCaseStudies[(index + 1) % allCaseStudies.length] };
}

/** The URL-dependent part of the page. Reads `params` here, inside Suspense. */
export async function CaseStudy({ params }: Pick<PageProps<"/work/[slug]">, "params">) {
  const { slug } = await params;
  // Unknown slugs never reach the cache, so random URLs can't fill it.
  if (!allCaseStudies.some((p) => p.slug === slug)) notFound();
  const found = await getCaseStudy(slug);
  if (!found) notFound();
  const { project, next } = found;
  const fp = isFinPilot(project) ? project : null;
  const hasLinks = Boolean(fp || project.links.length);
  // A case study with no decisions and no links is thin: one compact column, no side nav.
  const thin = !fp && !hasLinks && project.decisions.length === 0;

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
    <div>
      <ProjectJsonLd project={project} />

      <header className="mt-10 max-w-[48rem]">
        <h1 className="font-display text-title font-medium tracking-[-0.04em] text-text">
          <ViewTransition name={`case-title-${project.slug}`} share="morph" default="none">
            <span className="-ms-[0.035em] inline-block">{project.name}</span>
          </ViewTransition>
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

      <div className={thin ? "mt-12" : "mt-16 grid gap-12 lg:grid-cols-12 lg:gap-8"}>
        {thin ? null : (
          <aside className="hidden lg:col-span-3 lg:block">
            <CaseNav items={nav} />
          </aside>
        )}

        <div className={thin ? "max-w-[48rem] space-y-14" : "space-y-14 lg:col-span-8 lg:col-start-5"}>
          {thin ? null : <CaseNavMobile items={nav} />}

          <CaseSection id="overview" title="Overview">
            <p className="max-w-measure text-muted">{project.summary}</p>
          </CaseSection>

          <CaseSection id="problem" title="The problem">
            <p className="max-w-measure text-muted">{project.problem}</p>
          </CaseSection>

          <CaseSection id="built" title="What I built">
            <ul className="max-w-measure space-y-3 text-muted">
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
              <div className="max-w-measure space-y-4 text-muted">
                {fp.buildStory.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </CaseSection>
          ) : null}

          <CaseSection id="how-it-works" title="How it works">
            {fp ? <p className="mb-6 max-w-measure text-text">{fp.pipelineNote}</p> : null}
            <SystemFlow project={project} />
            {!hasLinks && project.codeNote ? (
              <p className="mt-6 text-sm text-muted">{project.codeNote}</p>
            ) : null}
          </CaseSection>

          {project.decisions.length ? (
            <CaseSection id="decisions" title="Decisions">
              <ul>
                {project.decisions.map((d) => (
                  <li key={d.title} className="border-t border-line py-5 first:border-t-0 first:pt-0">
                    <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-text">{d.title}</h3>
                    <p className="mt-2 max-w-measure text-muted">{d.body}</p>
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
                        <span aria-hidden="true" className="mt-[0.5rem] size-1.5 shrink-0 bg-muted" />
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
                        <span aria-hidden="true" className="mt-[0.5rem] size-1.5 shrink-0 border border-muted" />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="mt-8 max-w-measure text-sm text-muted">{fp.tests}</p>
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
                  </div>
                  <p className="mt-4 max-w-[30rem] text-sm text-muted">{fp.demo.note}</p>
                  <div className="mt-5 inline-block max-w-full rounded-[4px] border border-line p-4 text-sm">
                    <p className="text-text">Demo login</p>
                    <dl className="mt-2 grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-2">
                      <dt className="text-muted">Email</dt>
                      <dd className="flex items-center gap-2">
                        <span className="min-w-0 font-mono text-xs break-all text-text select-all">{fp.demo.login}</span>
                        <CopyButton value={fp.demo.login} label="email" />
                      </dd>
                      <dt className="text-muted">Password</dt>
                      <dd className="flex items-center gap-2">
                        <span className="min-w-0 font-mono text-xs break-all text-text select-all">{fp.demo.password}</span>
                        <CopyButton value={fp.demo.password} label="password" />
                      </dd>
                    </dl>
                  </div>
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
                <p className={`max-w-[30rem] text-sm text-muted ${fp || project.links.length ? "mt-5" : ""}`}>
                  {project.codeNote}
                </p>
              ) : null}
            </CaseSection>
          ) : null}
        </div>
      </div>

      <Link
        href={`/work/${next.slug}`}
        transitionTypes={NAV_FORWARD}
        prefetch
        className="group trace-host mt-24 block border-y border-line py-8"
      >
        <span className="block text-sm text-muted">Next project</span>
        <span className="mt-1 block font-display text-3xl font-medium tracking-[-0.03em] text-text transition-colors duration-150 group-hover:text-signal">
          {next.name}
        </span>
        <span className="mt-2 block max-w-[30rem] text-muted">{next.tagline}</span>
        <TraceLine />
      </Link>
    </div>
  );
}
