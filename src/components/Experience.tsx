import Section from "./Section";
import { experience } from "@/data/content";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Work experience">
      <ol className="relative ml-2 border-l border-line">
        {experience.map((job) => (
          <li key={job.company + job.period} className="relative pl-6 sm:pl-8">
            <span aria-hidden className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-olive" />
            <article className="rounded-lg border border-line bg-paper p-5 shadow-soft sm:p-7">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-lg font-semibold">{job.role}</h3>
                <p className="text-sm text-muted">{job.period}</p>
              </div>
              <p className="mt-1 text-sm text-olive">{job.company} · {job.location}</p>
              <ul className="mt-5 list-disc space-y-2.5 pl-5 text-sm leading-relaxed marker:text-olive sm:text-base">
                {job.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
