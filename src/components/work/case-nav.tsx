"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ChevronDown } from "lucide-react";

type Item = { id: string; label: string };

/**
 * The current section is the last one whose top has passed 30% of the viewport; at the very bottom
 * of the page it's the last item, so short final sections still light up.
 */
function useActiveSection(items: Item[]) {
  const [active, setActive] = useState<string | null>(items[0]?.id ?? null);

  useEffect(() => {
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter((e): e is HTMLElement => e !== null);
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
      for (const el of els)
        if (el.getBoundingClientRect().top <= line) current = el.id;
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

  return active;
}

/**
 * Case-study table of contents (lg and up). One indicator travels between items (transform only);
 * its position is measured on mount, on resize and once fonts are ready. Current = signal bar and
 * text-text; hover = text-text only, no bar.
 */
export function CaseNav({ items }: { items: Item[] }) {
  const active = useActiveSection(items);
  const listRef = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState<{ top: number; h: number } | null>(null);
  const [travel, setTravel] = useState(false);

  const measure = useCallback(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>('a[aria-current="location"]');
    if (link) setBar({ top: link.offsetTop, h: link.offsetHeight });
  }, []);

  useLayoutEffect(measure, [measure, active]);

  useEffect(() => {
    // Only start animating the indicator after its first placement.
    const frame = requestAnimationFrame(() => setTravel(true));
    window.addEventListener("resize", measure);
    void document.fonts?.ready.then(measure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  return (
    <nav aria-label="On this page" className="sticky top-28">
      <div ref={listRef} className="relative">
        <ul className="space-y-2 border-l border-line">
          {items.map((n) => {
            const current = n.id === active;
            return (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={current ? "location" : undefined}
                  className={`block py-0.5 pl-4 text-sm transition-colors duration-150 hover:text-text ${
                    current ? "text-text" : "text-muted"
                  }`}
                >
                  {n.label}
                </a>
              </li>
            );
          })}
        </ul>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 left-0 h-px w-px origin-top bg-signal ${
            travel
              ? "transition-transform duration-[var(--dur-base)] ease-[var(--ease-in-out-quart)] motion-reduce:transition-none"
              : ""
          }`}
          style={{
            opacity: bar ? 1 : 0,
            transform: bar
              ? `translateY(${bar.top}px) scaleY(${bar.h})`
              : undefined,
          }}
        />
      </div>
    </nav>
  );
}

/** "On this page" disclosure for phones and tablets, where the side nav is hidden. Works without JS. */
export function CaseNavMobile({ items }: { items: Item[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details ref={ref} className="group border-y border-line lg:hidden">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-2 text-sm text-text [&::-webkit-details-marker]:hidden">
        On this page
        <ChevronDown
          aria-hidden="true"
          className="size-4 text-muted transition-transform duration-[var(--dur-base)] group-open:rotate-180 motion-reduce:transition-none"
        />
      </summary>
      <ul className="pb-3">
        {items.map((n) => (
          <li key={n.id}>
            <a
              href={`#${n.id}`}
              onClick={() => ref.current?.removeAttribute("open")}
              className="block py-2 text-sm text-muted transition-colors duration-150 hover:text-text"
            >
              {n.label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
