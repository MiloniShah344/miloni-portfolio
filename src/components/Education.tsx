import Section from "./Section";
import { education } from "@/data/content";

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Education">
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((e) => (
          <article key={e.degree} className="rounded-lg border border-line bg-paper p-5 shadow-soft sm:p-6">
            <h3 className="text-base font-semibold sm:text-lg">{e.degree}</h3>
            {e.field && <p className="mt-1 text-sm">{e.field}</p>}
            <p className="mt-1 text-sm text-olive">{e.school}</p>
            <p className="mt-4 flex flex-wrap justify-between gap-2 text-sm text-muted">
              <span>{e.period}</span><span className="font-medium text-charcoal">{e.score}</span>
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
