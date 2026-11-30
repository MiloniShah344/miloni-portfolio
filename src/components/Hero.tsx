import { Download, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/content";

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="mx-auto w-full max-w-5xl px-5 pb-16 pt-14 sm:px-8 md:pb-24 md:pt-24">
      <p className="flex items-center gap-2 text-sm text-muted">
        <MapPin size={15} aria-hidden /> {profile.location}
      </p>
      <h1 id="hero-title" className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">{profile.name}</h1>
      <p className="mt-3 text-lg font-medium text-olive sm:text-xl">{profile.title}</p>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{profile.headline}</p>

      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <a href={profile.resumeFile} download className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-charcoal px-6 text-sm font-medium text-ivory transition-colors hover:bg-olive">
          <Download size={16} aria-hidden /> Download Resume
        </a>
        <a href="#contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-charcoal/30 px-6 text-sm font-medium transition-colors hover:border-charcoal">
          <Mail size={16} aria-hidden /> Get in touch
        </a>
      </div>
    </section>
  );
}
