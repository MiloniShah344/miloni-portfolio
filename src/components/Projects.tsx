import { ArrowUpRight, Github } from "lucide-react";
import Section from "./Section";
import Tag from "./Tag";
import { projects, type Project } from "@/data/content";

function LinkSlot({ href, label, icon }: { href?: string; label: string; icon: React.ReactNode }) {
  const base = "inline-flex min-h-11 items-center gap-2 rounded-md border px-3.5 text-sm font-medium transition-colors";
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} border-charcoal bg-charcoal text-ivory hover:border-olive hover:bg-olive`}>
        {icon} {label} <ArrowUpRight size={14} aria-hidden />
      </a>
    );
  }
  return (
    <span className={`${base} cursor-not-allowed border-dashed border-line text-muted`} aria-disabled="true" title="Link coming soon">
      {icon} {label} · soon
    </span>
  );
}

function ProjectCard({ p, index }: { p: Project; index: number }) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-line bg-paper p-5 shadow-soft transition-colors hover:border-olive/50 sm:p-6">
      <div className="flex flex-wrap items-atart justify-between gap-2">
        {/* <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          Project {String(index + 1).padStart(2, "0")}
        </span> */}
        {p.badge && <span className="rounded-full border border-olive/40 bg-olive/5 px-2.5 py-1 text-xs font-medium text-olive">{p.badge}</span>}
      </div>
      <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.tagline}</p>
      <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-olive">
        {p.features.map((f) => <li key={f}>{f}</li>)}
      </ul>
      <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label={`${p.name} technologies`}>
        {p.tech.map((t) => <Tag key={t}>{t}</Tag>)}
      </ul>
      <div className="flex flex-wrap gap-2.5 pt-6">
        <LinkSlot href={p.github} label="GitHub" icon={<Github size={15} aria-hidden />} />
        {/* <LinkSlot href={p.demo} label="Live demo" icon={<ExternalLink size={15} aria-hidden />} /> */}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Featured projects">
      <div className="grid gap-4 md:grid-cols-2 md:gap-5">
        {projects.map((p, index) => <ProjectCard key={p.name} p={p} index={index} />)}
      </div>
    </Section>
  );
}
