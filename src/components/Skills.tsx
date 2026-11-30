import Section from "./Section";
import Tag from "./Tag";
import { primaryStrengths, skills } from "@/data/content";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Technical skills">
      <div className="mb-10 rounded-lg border border-line bg-paper p-5 shadow-soft">
        <h3 className="text-sm font-semibold">Core strengths</h3>
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Core strengths">
          {primaryStrengths.map((s) => <Tag key={s} strong>{s}</Tag>)}
        </ul>
      </div>
      <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
        {skills.map((group) => (
          <div key={group.category}>
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{group.category}</dt>
            <dd>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((i) => <Tag key={i} strong={primaryStrengths.includes(i)}>{i}</Tag>)}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
