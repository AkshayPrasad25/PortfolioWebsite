import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "quiet";

const base =
  "inline-flex items-center gap-2 rounded-[3px] text-sm font-medium transition-colors duration-150 focus-visible:outline-offset-4 [&_svg]:size-4 [&_svg]:shrink-0";

const variants: Record<Variant, string> = {
  primary: "bg-signal px-4 py-2.5 text-ink hover:bg-signal-bright",
  secondary: "border border-line bg-surface px-4 py-2.5 text-text hover:border-muted/60 hover:bg-raised",
  quiet: "px-0 py-1 text-muted underline decoration-line underline-offset-[6px] hover:text-text hover:decoration-signal",
};

type Common = { variant?: Variant; children: ReactNode; className?: string };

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
    </a>
  );
}
