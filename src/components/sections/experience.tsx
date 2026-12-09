import { Section } from "@/components/ui/section";
import { experience, experienceFootnote } from "@/content/experience";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-16">
        {experience.map((item) => (
          <article key={`${item.company}-${item.start}`}>
            <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-text">{item.role}</h3>
            <p className="mt-2 flex flex-wrap items-baseline gap-x-3">
              <span className="text-text">{item.company}</span>
              <span className="text-muted">{item.team}</span>
            </p>
            <p className="mt-1 font-mono text-xs text-muted tabular-nums">
              {item.start} – {item.end}
            </p>
            <p className="mt-5 max-w-[60ch] text-muted">{item.summary}</p>
            <div className="mt-10 space-y-10">
              {item.groups.map((group) => (
                <div key={group.title}>
                  <h4 className="font-display text-base font-medium text-text">{group.title}</h4>
                  <ul className="mt-4 flex flex-col gap-3">
                    {group.points.map((point) => (
                      <li key={point} className="relative max-w-[62ch] pl-6 text-base text-text/90">
                        <span aria-hidden="true" className="bullet-mark absolute top-[0.6rem] left-0 size-[6px] border border-muted/70" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
      <p className="mt-12 max-w-[60ch] text-sm text-muted">{experienceFootnote}</p>
    </Section>
  );
}
