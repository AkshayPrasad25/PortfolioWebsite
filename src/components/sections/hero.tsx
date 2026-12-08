import { Container } from "@/components/ui/container";
import { Download } from "lucide-react";
import type { CSSProperties } from "react";
import { ButtonAnchor, ButtonLink } from "@/components/ui/button";
import { IdeaTrace } from "@/components/hero/idea-trace";
import { HeroGrid } from "@/components/hero/hero-grid";
import { hero, site } from "@/content/site";

const gridMask = "radial-gradient(ellipse 100% 75% at 30% 30%, #000 35%, transparent 80%)";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

/** Splits after the first ", " (the comma stays on line 1). No comma: one line. */
function headlineLines(text: string): string[] {
  const i = text.indexOf(", ");
  return i === -1 ? [text] : [text.slice(0, i + 1), text.slice(i + 2)];
}

export function Hero() {
  const lines = headlineLines(hero.headline);
  return (
    <div className="relative flex min-h-[min(calc(100svh-4rem),56rem)] flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0"
        style={{ maskImage: gridMask, WebkitMaskImage: gridMask }}
      />
      <HeroGrid mask={gridMask} />
      <Container className="relative flex flex-1 flex-col">
        <div className="pt-[clamp(3rem,10svh,8rem)]">
          <h1>
            <span className="motion-surface block font-display text-lg text-muted" style={delay(0)}>
              <span className="text-text">{site.name}</span>
              <span className="sr-only">. </span>
              <span className="mt-1 block sm:mt-0 sm:ml-4 sm:inline">
                {site.role} at {site.employer}
              </span>
            </span>
            <span className="mt-6 block max-w-[14ch] text-display font-medium tracking-[-0.04em] text-text">
              {lines.map((line, i) => (
                <span key={line} className="rise-mask block">
                  <span className="rise-line block" style={delay(60 + i * 90)}>
                    {line}
                  </span>
                </span>
              ))}
            </span>
          </h1>
          <p className="motion-surface mt-6 max-w-[38rem] text-lg text-muted" style={delay(300)}>
            {hero.intro}
          </p>
          <div className="motion-surface mt-8 flex flex-wrap items-center gap-x-3 gap-y-4" style={delay(390)}>
            <ButtonLink href="/#work" variant="primary">
              Explore projects
            </ButtonLink>
            <ButtonAnchor href={site.resume.file} download={site.resume.downloadName}>
              <Download aria-hidden="true" />
              Download resume
            </ButtonAnchor>
            <ButtonLink href="/#contact" variant="quiet" className="sm:ml-2">
              Contact
            </ButtonLink>
          </div>
        </div>
        <div className="mt-auto pt-12 pb-[clamp(2.5rem,6svh,4.5rem)]">
          <IdeaTrace />
        </div>
      </Container>
    </div>
  );
}
