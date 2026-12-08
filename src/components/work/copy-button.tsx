"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

/**
 * Copies a value. If the clipboard call is rejected nothing is shown, so the select-all fallback on
 * the value still works. Nothing is ever read from the clipboard.
 */
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return;
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  }

  const icon =
    "absolute inset-0 m-auto size-4 transition-opacity duration-[120ms] motion-reduce:transition-none";

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${label}`}
        className="relative -my-1 size-8 shrink-0 rounded-[3px] text-muted transition-[color,transform] duration-150 before:absolute before:-inset-[6px] before:content-[''] hover:text-text active:translate-y-px motion-reduce:transition-none"
      >
        <Copy aria-hidden="true" className={`${icon} ${copied ? "opacity-0" : "opacity-100"}`} />
        <Check aria-hidden="true" className={`${icon} text-signal ${copied ? "opacity-100" : "opacity-0"}`} />
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `Copied ${label}` : ""}
      </span>
    </>
  );
}
