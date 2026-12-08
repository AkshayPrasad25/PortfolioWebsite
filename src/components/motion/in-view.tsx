"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";

type InViewProps = {
  as?: "div" | "section" | "figure" | "ol" | "ul" | "li";
  /** Fraction visible that counts as in view. */
  amount?: number;
  /** true: flips to "true" once and stops. false: toggles both ways, and goes "false" when the tab is hidden. */
  once?: boolean;
  rootMargin?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
} & Omit<HTMLAttributes<HTMLElement>, "children">;

/**
 * Writes data-inview="true" | "false" on its element. The server renders "false"; an
 * IntersectionObserver flips it. The attribute is written through a ref, so crossings never re-render React.
 * Style descendants with group-data-[inview=true]:... or [data-inview="true"] .x in CSS.
 */
export function InView({
  as = "div",
  amount = 0.35,
  once = true,
  rootMargin = "0px",
  className,
  style,
  children,
  ...rest
}: InViewProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let visible = false;
    const write = () => {
      el.dataset.inview = visible && (once || !document.hidden) ? "true" : "false";
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible = entry.isIntersecting;
          if (visible && once) {
            el.dataset.inview = "true";
            io.disconnect();
            return;
          }
          write();
        }
      },
      { threshold: amount, rootMargin },
    );
    io.observe(el);
    if (!once) document.addEventListener("visibilitychange", write);
    return () => {
      io.disconnect();
      if (!once) document.removeEventListener("visibilitychange", write);
    };
  }, [amount, once, rootMargin]);

  // The tag varies, but every allowed tag takes the same props and ref, so one cast keeps the JSX simple.
  const Tag = as as "div";
  return (
    <Tag {...rest} ref={ref} className={className} style={style} data-inview="false">
      {children}
    </Tag>
  );
}
