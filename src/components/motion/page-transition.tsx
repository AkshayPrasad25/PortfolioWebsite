import { ViewTransition } from "react";
import type { ReactNode } from "react";
import { ScrollReset } from "./scroll-reset";

/** Link transitionTypes: going deeper (home to case study) and coming back. */
export const NAV_FORWARD: string[] = ["nav-forward"];
export const NAV_BACK: string[] = ["nav-back"];

const byType = { "nav-forward": "page-forward", "nav-back": "page-back", default: "none" } as const;

/** Directional page hand-off. Classes live in globals.css. Only navigations that carry a type animate. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={byType} exit={byType} default="none">
      <ScrollReset />
      {children}
    </ViewTransition>
  );
}
