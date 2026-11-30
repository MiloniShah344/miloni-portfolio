import Section from "./Section";
import { profile } from "@/data/content";

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="About me">
      <p className="max-w-3xl text-base leading-relaxed text-charcoal/90 sm:text-lg">{profile.summary}</p>
    </Section>
  );
}
