import type { ReactNode } from "react";

/** An h2 block on the case study page. */
export function CaseSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24 border-t border-line pt-10 first:border-t-0 first:pt-0 max-lg:[details+&]:border-t-0 max-lg:[details+&]:pt-0">
      <h2 id={`${id}-heading`} className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-text">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}
