import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { TraceLine } from "@/components/motion";

type Variant = "primary" | "secondary" | "quiet";

const base =
  "inline-flex items-center gap-2 rounded-[3px] text-sm font-medium transition-[color,background-color,border-color,transform] duration-150 active:translate-y-px focus-visible:outline-offset-4 [&_svg]:size-4 [&_svg]:shrink-0";

const variants: Record<Variant, string> = {
  primary: "bg-signal px-4 py-2.5 text-ink hover:bg-signal-bright",
  secondary: "border border-line bg-surface px-4 py-2.5 text-text hover:border-muted/60 hover:bg-raised",
  quiet: "trace-host press-text px-0 py-1 text-muted hover:text-text",
};

type Common = { variant?: Variant; children: ReactNode; className?: string };

/** The quiet variant is text with a resting hairline under it; the signal line draws over it on hover and focus. */
const trace = (variant: Variant) => (variant === "quiet" ? <TraceLine track className="[--trace-offset:-2px]" /> : null);

/** Internal navigation. */
export function ButtonLink({
  variant = "secondary",
  className = "",
  children,
  ...props
}: Common & ComponentProps<typeof Link>) {
  return (
    <Link className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
      {trace(variant)}
    </Link>
  );
}

/**
 * External links, mailto and file downloads. External http(s) links always
 * open with rel="noopener noreferrer".
 */
export function ButtonAnchor({
  variant = "secondary",
  className = "",
  children,
  href,
  ...props
}: Common & ComponentProps<"a"> & { href: string }) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {trace(variant)}
    </a>
  );
}
