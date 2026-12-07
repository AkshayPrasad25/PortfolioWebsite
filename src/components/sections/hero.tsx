import { Container } from "@/components/ui/container";
import { Download } from "lucide-react";
import { ButtonAnchor, ButtonLink } from "@/components/ui/button";
import { IdeaTrace } from "@/components/hero/idea-trace";
import { hero, site } from "@/content/site";

const gridMask = "radial-gradient(ellipse 100% 75% at 30% 30%, #000 35%, transparent 80%)";

export function Hero() {
  return (
    <div className="relative flex min-h-[calc(100dvh-4rem)] flex-col justify-center overflow-hidden py-10 sm:py-14">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0"
        style={{ maskImage: gridMask, WebkitMaskImage: gridMask }}
      />
      <Container className="relative">
        <h1>
          <span className="block font-display text-lg text-muted">
            <span className="text-text">{site.name}</span>
            <span className="sr-only">. </span>
            <span className="mt-1 block sm:mt-0 sm:ml-4 sm:inline">
              {site.role} at {site.employer}
            </span>
          </span>
          <span className="mt-6 block max-w-[14ch] text-display font-medium tracking-[-0.04em] text-text">
            {hero.headline}
          </span>
        </h1>
        <p className="mt-6 max-w-[38rem] text-lg text-muted">{hero.intro}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-4">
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
        <div className="mt-12 sm:mt-14">
          <IdeaTrace />
        </div>
      </Container>
    </div>
  );
}
