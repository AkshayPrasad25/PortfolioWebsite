import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { BrokenTrace } from "@/app/broken-trace";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Project not found" };

const mask = "radial-gradient(ellipse 80% 70% at 20% 30%, #000 25%, transparent 68%)";

export default function NotFound() {
  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0"
        style={{ maskImage: mask, WebkitMaskImage: mask }}
      />
      <Container className="relative pt-24 pb-32 sm:pt-32">
        <BrokenTrace />
        <p className="mt-6 font-mono text-xs text-muted">404</p>
        <h1 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] text-text">
          That project isn&apos;t here.
        </h1>
        <p className="mt-4 max-w-measure text-muted">There is no project at this address.</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <ButtonLink href="/#work" variant="primary">
            All work
          </ButtonLink>
          <ButtonLink href="/">Home</ButtonLink>
        </div>
      </Container>
    </div>
  );
}
