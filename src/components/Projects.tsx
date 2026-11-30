import { Github, ExternalLink } from "lucide-react";
import Section from "./Section";
import Tag from "./Tag";
import { projects, type Project } from "@/data/content";

function LinkSlot({ href, label, icon }: { href?: string; label: string; icon: React.ReactNode }) {
  const base = "inline-flex min-h-11 items-center gap-2 rounded-md border px-3.5 text-sm";
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} border-charcoal/30 transition-colors hover:border-charcoal`}>
        {icon} {label}
      </a>
    );
  }
  return (
    <span className={`${base} cursor-not-allowed border-dashed border-line text-muted`} aria-disabled="true" title="Link coming soon">
      {icon} {label} · soon
    </span>
  );
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-line bg-paper p-5 shadow-soft sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="text-lg font-semibold">{p.name}</h3>
        {p.badge && <span className="rounded-full border border-olive/40 px-2.5 py-0.5 text-xs text-olive">{p.badge}</span>}
      </div>
      <p className="mt-1 text-sm text-muted">{p.tagline}</p>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-olive">
        {p.features.map((f) => <li key={f}>{f}</li>)}
      </ul>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${p.name} technologies`}>
        {p.tech.map((t) => <Tag key={t}>{t}</Tag>)}
      </ul>
      <div className="mt-auto flex flex-wrap gap-2.5 pt-6">
        <LinkSlot href={p.github} label="GitHub" icon={<Github size={15} aria-hidden />} />
        <LinkSlot href={p.demo} label="Live demo" icon={<ExternalLink size={15} aria-hidden />} />
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Featured projects">
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => <ProjectCard key={p.name} p={p} />)}
      </div>
    </Section>
  );
}
