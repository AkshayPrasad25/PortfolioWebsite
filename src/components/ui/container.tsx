import type { ReactNode } from "react";

/** Page width and side padding. Everything aligns to this. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-(--container-page) px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}
