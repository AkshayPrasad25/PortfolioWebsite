import Link from "next/link";
import { Tag } from "@/components/ui/tag";
import type { Project } from "@/content/projects";

/** A featured project as a hairline-separated, fully clickable row. */
export function ProjectRow({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group -mx-3 block border-t border-line px-3 py-7 transition-colors duration-150 hover:bg-raised/40 focus-visible:outline-offset-[-2px]"
    >
      <div className="grid gap-4 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-text transition-colors duration-150 group-hover:text-signal">
            {project.name}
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
    </Link>
  );
}
