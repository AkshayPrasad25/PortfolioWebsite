import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Work } from "@/components/sections/work";
import { Recognition } from "@/components/sections/recognition";
import { Skills } from "@/components/sections/skills";
import { Contact } from "@/components/sections/contact";
import { PageTransition } from "@/components/motion";
import { PersonJsonLd } from "@/components/seo/person-jsonld";

export default function HomePage() {
  return (
    <PageTransition>
      <PersonJsonLd />
      <Hero />
      <div className="gutter-page relative">
        {/* The gutter trace: one hairline that every section node sits on, with a scroll-linked signal on top. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-full max-w-(--container-page) -translate-x-1/2 lg:block"
        >
          <div className="gutter-trace absolute inset-y-0 left-6 w-px" />
          <div className="spine" style={{ bottom: "var(--spine-end)" }}>
            <div className="spine-fill">
              <span className="spine-head" />
            </div>
          </div>
          {/* Terminal node: lights when the signal arrives at the end of the board. */}
          <span
            className="absolute left-[calc(1.5rem+0.5px-6px)] size-3 border border-signal bg-ink"
            style={{ bottom: "var(--spine-end)" }}
          />
          <span
            className="terminal-node-lit absolute left-[calc(1.5rem+0.5px-6px)] size-3 bg-signal"
            style={{ bottom: "var(--spine-end)" }}
          />
          <span
            className="absolute left-[calc(1.5rem+0.5px-3px)] size-1.5 bg-ink"
            style={{ bottom: "calc(var(--spine-end) + 3px)" }}
          />
        </div>
        <About />
        <Experience />
        <Work />
        <Recognition />
        <Skills />
        <Contact />
      </div>
    </PageTransition>
  );
}
