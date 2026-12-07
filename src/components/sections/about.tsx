import { Section } from "@/components/ui/section";
import { about } from "@/content/site";

export function About() {
  const { education } = about;
  return (
    <Section id="about" title="About">
      <p className="max-w-[30ch] font-display text-xl text-text">{about.lead}</p>
      <div className="mt-10">
        {about.beats.map((beat) => (
          <div key={beat.title} className="border-t border-line py-6">
            <h3 className="font-display text-lg font-medium text-text">{beat.title}</h3>
            <p className="mt-2 max-w-[60ch] text-muted">{beat.body}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-t border-line pt-6 text-sm text-muted">
        <span className="text-text">{education.degree}</span>
        <span>{education.school}</span>
        <span className="font-mono text-xs">{education.year}</span>
        <span className="font-mono text-xs">{education.grade}</span>
      </div>
    </Section>
  );
}
