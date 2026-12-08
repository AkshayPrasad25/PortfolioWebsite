"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Fades the page content in once per route. Keyed by pathname so each navigation replays it. */
export function PageEnter({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
}
