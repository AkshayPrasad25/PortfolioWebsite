"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FileText, Menu, X } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/container";

const nav = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#work", label: "Work" },
  { href: "/#recognition", label: "Recognition" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const onResume = pathname === site.resume.page;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const mq = window.matchMedia("(min-width: 48rem)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        open
          ? "border-line bg-ink"
          : scrolled
            ? "border-line bg-ink/85 backdrop-blur-md"
            : "border-transparent bg-transparent"
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-3 sm:gap-6">
        <Link href="/" className="font-display text-[1.0625rem] whitespace-nowrap font-medium tracking-[-0.01em] text-text">
          {site.name}
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-7 text-sm text-muted">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-text">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={site.resume.page}
            aria-current={onResume ? "page" : undefined}
            className={`inline-flex items-center gap-2 rounded-[3px] border border-signal/50 px-2.5 py-1.5 text-sm font-medium transition-colors hover:bg-signal hover:text-ink sm:px-3 ${
              onResume ? "bg-signal text-ink" : "text-signal"
            }`}
          >
            <FileText aria-hidden="true" className="hidden size-4 min-[400px]:block" />
            Resume
          </Link>
          <button
            type="button"
            className="-mr-2.5 inline-flex size-11 items-center justify-center rounded-[3px] text-muted hover:text-text md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      <nav id="mobile-nav" aria-label="Primary" hidden={!open} className="border-t border-line md:hidden">
        <Container>
          <ul className="flex flex-col py-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-display text-lg text-text"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </header>
  );
}
