"use client";

import { useEffect } from "react";
import { Container } from "@/components/ui/container";
import { BrokenTrace } from "@/app/broken-trace";
import { ButtonLink } from "@/components/ui/button";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="pt-24 pb-32 sm:pt-32">
      <BrokenTrace animated={false} />
      <h1 className="mt-6 font-display text-3xl font-medium tracking-[-0.03em] text-text">
        Something went wrong loading this page.
      </h1>
      <p className="mt-4 max-w-measure text-muted">Try again, or head back to the home page.</p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => retry()}
          className="inline-flex items-center gap-2 rounded-[3px] bg-signal px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:bg-signal-bright focus-visible:outline-offset-4"
        >
          Try again
        </button>
        <ButtonLink href="/">Home</ButtonLink>
      </div>
    </Container>
  );
}
