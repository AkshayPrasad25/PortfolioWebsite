"use client";

import { useLayoutEffect } from "react";

/*
 * View transitions only animate elements that are inside the viewport when React measures the new page.
 * Next scrolls a pushed route to the top after the transition has started, so from halfway down the home
 * page the new page (and the project title the row morphs into) is still off screen at that moment, and
 * nothing animates. This does the same scroll-to-top earlier: in a layout effect of the incoming page, inside
 * the transition's update callback. Only for plain same-origin clicks to another path without a hash, which
 * is exactly when Next would scroll to the top anyway. Back/forward and hash links are left to Next.
 */
let pending: { path: string; at: number } | null = null;
let listening = false;

function onClick(e: MouseEvent) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = (e.target as Element | null)?.closest?.("a[href]");
  if (!(a instanceof HTMLAnchorElement) || a.target || a.hasAttribute("download")) return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin || url.hash || url.pathname === location.pathname) return;
  pending = { path: url.pathname, at: performance.now() };
}

export function ScrollReset() {
  useLayoutEffect(() => {
    if (!listening) {
      listening = true;
      document.addEventListener("click", onClick, true);
    }
    const p = pending;
    if (!p || p.path !== location.pathname || performance.now() - p.at > 3000) return;
    pending = null;
    if (window.scrollY > 0) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);
  return null;
}
