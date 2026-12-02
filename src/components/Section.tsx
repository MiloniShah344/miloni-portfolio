type Props = { id: string; eyebrow: string; title: string; children: React.ReactNode };

export default function Section({ id, eyebrow, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-12 md:py-20">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive">{eyebrow}</p>
        <h2 id={`${id}-title`} className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
        <div className="mt-8 md:mt-10">{children}</div>
      </div>
    </section>
  );
}
