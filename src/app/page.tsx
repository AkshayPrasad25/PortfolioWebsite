import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Work } from "@/components/sections/work";
import { Recognition } from "@/components/sections/recognition";
import { Skills } from "@/components/sections/skills";
import { Contact } from "@/components/sections/contact";
import { PersonJsonLd } from "@/components/seo/person-jsonld";

export default function HomePage() {
  return (
    <>
      <PersonJsonLd />
      <Hero />
      <div className="relative">
        {/* The gutter trace: one hairline that every section node sits on. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-full max-w-[76rem] -translate-x-1/2 lg:block"
        >
          <div className="gutter-trace absolute inset-y-0 left-0 w-px" />
        </div>
        <About />
        <Experience />
        <Work />
        <Recognition />
        <Skills />
        <Contact />
      </div>
    </>
  );
}
