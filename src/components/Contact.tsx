import { Github, Linkedin, Mail } from "lucide-react";
import Section from "./Section";
import { profile } from "@/data/content";

export default function Contact() {
  const item = "flex min-h-12 items-center gap-3 rounded-md border border-line bg-paper px-4 text-sm transition-colors hover:border-charcoal break-all";
  return (
    <Section id="contact" eyebrow="Contact" title="Get in touch">
      <p className="max-w-xl text-base leading-relaxed text-muted">
        I&apos;m happy to talk about backend engineering, collaboration or new opportunities. Email is the best way to reach me.
      </p>
      <div className="mt-7 grid max-w-xl gap-3">
        <a href={`mailto:${profile.email}`} className={item}><Mail size={17} className="shrink-0 text-olive" aria-hidden /> {profile.email}</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={item}><Linkedin size={17} className="shrink-0 text-olive" aria-hidden /> LinkedIn</a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className={item}><Github size={17} className="shrink-0 text-olive" aria-hidden /> GitHub</a>
      </div>
      <a href={`mailto:${profile.email}?subject=Hello%20${encodeURIComponent(profile.name)}`} className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-charcoal px-6 text-sm font-medium text-ivory transition-colors hover:bg-olive sm:w-auto">
        <Mail size={16} aria-hidden /> Send an email
      </a>
    </Section>
  );
}
