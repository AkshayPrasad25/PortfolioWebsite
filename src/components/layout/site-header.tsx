"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { FileText, Menu, X } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/container";
import { NAV_BACK } from "@/components/motion";

const nav = [
  { href: "/#about", label: "About", id: "about" },
  { href: "/#experience", label: "Experience", id: "experience" },
  { href: "/#work", label: "Work", id: "work" },
  { href: "/#recognition", label: "Recognition", id: "recognition" },
  { href: "/#contact", label: "Contact", id: "contact" },
];

/** Every section the page observes, in page order. Skills has no nav entry: the indicator fades out there. */
const sectionIds = ["about", "experience", "work", "recognition", "skills", "contact"];

type Pos = { x: number; w: number };

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const [last, setLast] = useState<string | null>(null);
  const [pos, setPos] = useState<Record<string, Pos>>({});
  const [animateIndicator, setAnimateIndicator] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const pathname = usePathname();
  const onHome = pathname === "/";
  const onResume = pathname === site.resume.page;
  const linkProps = onHome ? {} : { transitionTypes: NAV_BACK };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Menu: Escape closes and returns focus to the button, an outside tap closes, the page can't scroll behind it. */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButtonRef.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (headerRef.current?.contains(target)) return;
      if (document.getElementById("mobile-nav-links")?.contains(target)) return;
      setOpen(false);
    };
    const mq = window.matchMedia("(min-width: 48rem)");
    const onMq = () => mq.matches && setOpen(false);
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    mq.addEventListener("change", onMq);
    return () => {
      root.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  /* Indicator geometry: measured on mount, on resize and when the web fonts land. Never during scroll. */
  const measure = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const next: Record<string, Pos> = {};
    list.querySelectorAll<HTMLAnchorElement>("a[data-section]").forEach((a) => {
      next[a.dataset.section as string] = { x: a.offsetLeft, w: a.offsetWidth };
    });
    setPos(next);
  }, []);

  useLayoutEffect(() => {
    measure();
    const list = listRef.current;
    const ro = list ? new ResizeObserver(measure) : null;
    if (list) ro?.observe(list);
    window.addEventListener("resize", measure);
    void document.fonts?.ready.then(measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  /* Current section: the last one whose top is above 40% of the viewport. Home page only. */
  useEffect(() => {
    if (!onHome) return;
    const els = sectionIds.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const pick = () => {
      const line = window.innerHeight * 0.4;
      let id: string | null = null;
      for (const el of els) if (el.getBoundingClientRect().top <= line) id = el.id;
      setCurrent(id);
      if (id && nav.some((n) => n.id === id)) setLast(id);
    };
    pick();
    const io = new IntersectionObserver(pick, { rootMargin: "0px 0px -60% 0px", threshold: [0, 1] });
    els.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      setCurrent(null);
      setAnimateIndicator(false);
    };
  }, [onHome]);

  const target = current ? pos[current] : undefined;
  /* When there's no current link (Skills, or above About), the indicator fades out where it last was. */
  const rest = last ? pos[last] : undefined;
  const indicatorStyle: CSSProperties = target
    ? { transform: `translateX(${target.x}px) scaleX(${target.w})`, opacity: 1 }
    : rest
      ? { transform: `translateX(${rest.x}px) scaleX(${rest.w})`, opacity: 0 }
      : { transform: "scaleX(0)", opacity: 0 };

  /* Once the indicator has been placed, later moves travel; its first appearance doesn't slide in from the left. */
  useEffect(() => {
    if (target && !animateIndicator) {
      const id = requestAnimationFrame(() => setAnimateIndicator(true));
      return () => cancelAnimationFrame(id);
    }
  }, [target, animateIndicator]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header
        ref={headerRef}
        style={{ viewTransitionName: "site-header" }}
        className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
          open
            ? "border-line bg-ink"
            : scrolled
              ? "border-line bg-ink/92 backdrop-blur-md"
              : "border-transparent bg-transparent"
        }`}
      >
        <Container className="flex h-16 items-center justify-between gap-3 sm:gap-6">
          <Link
            href="/"
            {...linkProps}
            className="font-display text-[1.0625rem] whitespace-nowrap font-medium tracking-[-0.01em] text-text"
          >
            {site.name}
          </Link>

          <nav aria-label="Primary" className="relative hidden md:block">
            <ul ref={listRef} className="flex items-center gap-7 text-sm text-muted">
              {nav.map((item) => {
                const active = onHome && current === item.id;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      {...linkProps}
                      data-section={item.id}
                      aria-current={active ? "location" : undefined}
                      className={`transition-colors duration-150 hover:text-text ${active ? "text-text" : ""}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[6px] left-0 h-px w-px origin-left bg-signal"
              style={{
                ...indicatorStyle,
                transition: animateIndicator
                  ? "transform var(--dur-base) var(--ease-in-out-quart), opacity var(--dur-quick) linear"
                  : "none",
              }}
            />
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={site.resume.page}
              {...linkProps}
              aria-current={onResume ? "page" : undefined}
              className={`inline-flex items-center gap-2 rounded-[3px] border border-signal/50 px-2.5 py-1.5 text-sm font-medium transition-[color,background-color,border-color,transform] duration-150 hover:bg-signal hover:text-ink active:translate-y-px sm:px-3 ${
                onResume ? "bg-signal text-ink" : "text-signal"
              }`}
            >
              <FileText aria-hidden="true" className="hidden size-4 min-[400px]:block" />
              Resume
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              className="relative -mr-2.5 inline-flex size-11 items-center justify-center rounded-[3px] text-muted hover:text-text md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <Menu
                aria-hidden="true"
                className={`absolute size-5 transition-opacity duration-[120ms] ${open ? "opacity-0" : "opacity-100"}`}
              />
              <X
                aria-hidden="true"
                className={`absolute size-5 transition-opacity duration-[120ms] ${open ? "opacity-100" : "opacity-0"}`}
              />
            </button>
          </div>
        </Container>
      </header>

      {/*
        Full-screen panel on solid ink, below the header bar. It lives outside <header> because the header's
        backdrop-filter and view-transition-name would both turn it into the containing block for fixed children.
      */}
      <nav
        id="mobile-nav"
        aria-label="Primary"
        hidden={!open}
        className="fixed inset-x-0 top-16 bottom-0 z-30 overflow-y-auto overscroll-contain bg-ink md:hidden"
      >
        <Container>
          <ul id="mobile-nav-links" className="flex flex-col py-4">
            {nav.map((item, i) => (
              <li key={item.href} className="mobile-nav-item border-b border-line" style={{ "--i": i } as CSSProperties}>
                <Link
                  href={item.href}
                  {...linkProps}
                  onClick={closeMenu}
                  className="block py-4 font-display text-xl text-text"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </>
  );
}
