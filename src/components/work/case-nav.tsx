"use client";

import { useEffect, useState } from "react";

/**
 * Case-study table of contents. The current section is the last one whose top has passed 30% of the
 * viewport; at the very bottom of the page it's the last item, so short final sections still light up.
 */
export function CaseNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState<string | null>(items[0]?.id ?? null);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => e !== null);
    if (!els.length) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2) {
        setActive(els[els.length - 1].id);
        return;
      }
      const line = window.innerHeight * 0.3;
      let current = els[0].id;
      for (const el of els) if (el.getBoundingClientRect().top <= line) current = el.id;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <nav aria-label="On this page" className="sticky top-28">
      <ul className="space-y-2 border-l border-line">
        {items.map((n) => {
          const current = n.id === active;
          return (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                aria-current={current ? "location" : undefined}
                className={`-ml-px block border-l py-0.5 pl-4 text-sm transition-colors duration-150 hover:border-signal hover:text-text ${
                  current ? "border-signal text-text" : "border-transparent text-muted"
                }`}
              >
                {n.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
