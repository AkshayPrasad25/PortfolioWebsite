import { ViewTransition } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Tag } from "@/components/ui/tag";
import { NAV_FORWARD, TraceLine } from "@/components/motion";
import type { Project } from "@/content/projects";

/** A featured project as a hairline-separated, fully clickable row. */
export function ProjectRow({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      transitionTypes={NAV_FORWARD}
      prefetch
      className="group trace-host block border-t border-line py-7 focus-visible:outline-offset-4"
    >
      <div className="grid gap-4 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <h3 className="flex items-center gap-3 font-display text-xl font-medium tracking-[-0.02em] text-text transition-colors duration-150 group-hover:text-signal group-focus-visible:text-signal">
            <ViewTransition name={`case-title-${project.slug}`} share="morph" default="none">
              <span className="inline-block">{project.name}</span>
            </ViewTransition>
            <ArrowRight
              aria-hidden="true"
              className="size-4 shrink-0 text-muted transition-[transform,color] duration-[var(--dur-base)] ease-[var(--ease-out-expo)] group-hover:translate-x-1 group-hover:text-signal group-focus-visible:translate-x-1 group-focus-visible:text-signal motion-reduce:transition-none"
            />
          </h3>
          <p className="mt-1 font-mono text-xs text-muted">{project.kind}</p>
        </div>
        <div className="md:col-span-8">
          <p className="text-text">{project.tagline}</p>
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Stack">
            {project.stack.slice(0, 5).map((s) => (
              <li key={s}>
                <Tag>{s}</Tag>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <TraceLine />
    </Link>
  );
}
