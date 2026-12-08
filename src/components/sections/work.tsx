import { ViewTransition, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { ButtonAnchor, ButtonLink } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";
import { InView, NAV_FORWARD, TraceLine } from "@/components/motion";
import { ProjectRow } from "@/components/work/project-row";
import { featured, finpilot, otherBuilds } from "@/content/projects";

const chipTone = {
  plain: "border-line text-text/90",
  current: "border-wire text-text",
  signal: "border-signal text-text",
} as const;

const SHOWN_TAGS = 8;

export function Work() {
  const extra = finpilot.stack.length - SHOWN_TAGS;
  return (
    <Section id="work" tone="peak" title="Selected work" lead="Independent and team projects, with what I built on each.">
      <div className="rounded-[4px] border border-line bg-surface p-5 sm:p-8">
        <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-text">
          <ViewTransition name={`case-title-${finpilot.slug}`} share="morph" default="none">
            <span className="inline-block">{finpilot.name}</span>
          </ViewTransition>
        </h3>
        <p className="mt-2 text-lg text-text">{finpilot.tagline}</p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs text-muted">
          <span>{finpilot.kind}</span>
          <span>{finpilot.status}</span>
        </div>
        <p className="mt-5 max-w-[60ch] text-muted">{finpilot.summary}</p>

        <InView
          as="ol"
          amount={0.6}
          aria-label="FinPilot pipeline"
          className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-2 sm:gap-x-0"
        >
          {finpilot.flow.map((step, i) => (
            <li key={step.label} className="flex items-center">
              <span
                className={`pipe-chip rounded-[2px] border px-2 py-0.5 font-mono text-xs ${chipTone[step.tone ?? "plain"]}`}
                style={{ "--i": i } as CSSProperties}
              >
                {step.label}
              </span>
              {i < finpilot.flow.length - 1 ? (
                <span aria-hidden="true" className="hidden h-px w-3 bg-line sm:block" />
              ) : null}
            </li>
          ))}
        </InView>

        <ul aria-label="Stack" className="mt-6 flex flex-wrap items-center gap-2">
          {finpilot.stack.slice(0, SHOWN_TAGS).map((s) => (
            <li key={s}>
              <Tag>{s}</Tag>
            </li>
          ))}
          {extra > 0 ? (
            <li>
              <Link
                href="/work/finpilot"
                transitionTypes={NAV_FORWARD}
                className="trace-host text-sm text-muted transition-colors duration-150 hover:text-text"
              >
                and {extra} more
                <TraceLine track className="[--trace-offset:-0.2rem]" />
              </Link>
            </li>
          ) : null}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <ButtonLink href="/work/finpilot" variant="primary" transitionTypes={NAV_FORWARD} prefetch>
            Read the case study
          </ButtonLink>
          <ButtonAnchor href={finpilot.demo.href}>
            Try the demo
            <ArrowUpRight aria-hidden="true" />
          </ButtonAnchor>
          <span className="text-xs text-muted">Synthetic data</span>
        </div>
      </div>

      <div className="mt-10">
        {featured.map((p) => (
          <ProjectRow key={p.slug} project={p} />
        ))}
        <div className="border-t border-line" />
      </div>

      <div className="mt-10">
        <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-text">Other builds</h3>
        <ul className="mt-3">
          {otherBuilds.map((b) => (
            <li key={b.name} className="flex flex-wrap items-baseline gap-x-3 border-t border-line py-3 first:border-t-0">
              {b.href ? (
                <a
                  href={b.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="trace-host inline-flex items-center gap-1 text-text"
                >
                  {b.name}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                  <TraceLine track className="[--trace-offset:-0.25rem]" />
                </a>
              ) : (
                <span className="text-text">{b.name}</span>
              )}
              <span className="text-sm text-muted">{b.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
