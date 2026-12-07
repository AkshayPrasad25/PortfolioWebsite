import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { ResumeActions } from "@/components/ui/resume-actions";
import { IdeaTrace } from "@/components/hero/idea-trace";
import { hero, site } from "@/content/site";

const gridMask = "radial-gradient(ellipse 85% 80% at 35% 35%, #000 25%, transparent 100%)";

export function Hero() {
  return (
    <div className="relative flex min-h-[calc(100dvh-4rem)] flex-col justify-center overflow-hidden py-16 sm:py-24">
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
          <span className="mt-8 block max-w-[14ch] text-display font-medium tracking-[-0.04em] text-text">
            {hero.headline}
          </span>
        </h1>
        <p className="mt-8 max-w-[38rem] text-lg text-muted">{hero.intro}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-4">
          <ButtonLink href="/#work" variant="primary">
            Explore projects
          </ButtonLink>
          <ResumeActions />
          <ButtonLink href="/#contact" variant="quiet" className="sm:ml-2">
            Contact
          </ButtonLink>
        </div>
        <div className="mt-16 sm:mt-24">
          <IdeaTrace />
        </div>
      </Container>
    </div>
  );
}
