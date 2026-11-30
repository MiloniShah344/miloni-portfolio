import { Award } from "lucide-react";
import Section from "./Section";
import { certifications } from "@/data/content";

export default function Certifications() {
  return (
    <Section id="certifications" eyebrow="Certifications" title="Certifications">
      <ul className="grid gap-3 sm:grid-cols-2">
        {certifications.map((c) => (
          <li key={c} className="flex items-center gap-3 rounded-lg border border-line bg-paper px-4 py-3.5 text-sm shadow-soft">
            <Award size={18} className="shrink-0 text-olive" aria-hidden /> {c}
          </li>
        ))}
      </ul>
    </Section>
  );
}
