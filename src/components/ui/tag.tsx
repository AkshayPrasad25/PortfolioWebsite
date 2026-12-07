import type { ReactNode } from "react";

/** A technology name. Plain, small, no colour coding. */
export function Tag({ children, dim = false }: { children: ReactNode; dim?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-[2px] border border-line px-2 py-0.5 font-mono text-xs ${
        dim ? "text-muted" : "text-text/90"
      }`}
    >
      {children}
    </span>
  );
}
