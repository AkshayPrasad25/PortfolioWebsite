import { Section } from "@/components/ui/section";
import { Tag } from "@/components/ui/tag";
import { skillGroups } from "@/content/skills";

export function Skills() {
  return (
    <Section id="skills" title="Skills" tone="compact">
      <dl>
        {skillGroups.map((g) => (
          <div key={g.domain} className="grid gap-4 border-t border-line py-6 md:grid-cols-3 md:gap-8">
            <dt>
              <span className="font-display text-base font-medium text-text">{g.domain}</span>
              {g.note ? <span className="mt-1 block text-sm text-muted">{g.note}</span> : null}
            </dt>
            <dd className="md:col-span-2">
              <ul className="flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <li key={s.name}>
                    <Tag dim={s.familiar}>
                      {s.name}
                      {s.familiar ? " (familiar)" : ""}
                    </Tag>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
