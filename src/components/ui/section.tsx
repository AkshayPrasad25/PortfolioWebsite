import type { CSSProperties, ReactNode } from "react";
import { Container } from "./container";

type SectionProps = {
  id: string;
  title: string;
  /** One sentence under the title. Optional; most sections don't need it. */
  lead?: string;
  children: ReactNode;
  className?: string;
  /** Vertical rhythm: Work is the crest ("peak"), Skills is the quiet stretch ("compact"). */
  tone?: "default" | "peak" | "compact";
};

const tones = {
  default: "py-20 sm:py-24",
  peak: "py-24 sm:py-32 lg:py-40",
  compact: "py-16 sm:py-20",
} as const;

const nodePosition = "absolute top-[0.7rem] -left-[calc(1.5rem+3.5px)] hidden size-2 lg:block";

/**
 * The page's one section layout: title in a left rail, content to the right
 * on wide screens, stacked on narrow ones. A node on the gutter trace marks
 * each section start (desktop only, decorative).
 */
export function Section({ id, title, lead, children, className = "", tone = "default" }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={`relative ${tones[tone]} ${className}`}>
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <header className="relative lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <span aria-hidden="true" className={`section-node border border-signal bg-ink ${nodePosition}`} />
            <span aria-hidden="true" className={`section-node-lit bg-signal ${nodePosition}`} />
            <h2 id={headingId} className="text-2xl font-medium tracking-[-0.02em] text-text">
              {/* The timeline sits on the untransformed mask, not on the moving span. */}
              <span className="rise-mask block" style={{ viewTimeline: "--h block" } as CSSProperties}>
                <span className="heading-rise block">{title}</span>
              </span>
            </h2>
            {lead ? <p className="mt-4 max-w-sm text-muted">{lead}</p> : null}
          </header>
          <div className="lg:col-span-8">{children}</div>
        </div>
      </Container>
    </section>
  );
}
