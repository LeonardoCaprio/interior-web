import type { Testimonial } from "@/lib/content/types";
import { Reveal } from "./motion-reveal";

export function Testimonials({
  label,
  title,
  highlight,
  items,
}: {
  label: string;
  title: string[];
  highlight: string;
  items: Testimonial[];
}) {
  const [lead, ...rest] = items;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          {label}
        </p>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
          {title.join(" ")} <span className="text-accent">{highlight}</span>
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Reveal className="rounded-xl bg-forest p-8 text-paper md:row-span-2">
          <blockquote>
            <p className="font-display text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
              &ldquo;{lead.quote}&rdquo;
            </p>
            <footer className="mt-6">
              <p className="font-semibold">{lead.name}</p>
              <p className="mt-1 text-sm text-paper/70">{lead.role}</p>
            </footer>
          </blockquote>
        </Reveal>

        {rest.map((t, i) => (
          <Reveal
            key={t.name}
            delay={i * 0.08}
            className="rounded-xl border border-line bg-white p-6"
          >
            <blockquote>
              <p className="text-base leading-relaxed text-ink">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-4">
                <p className="font-semibold">{t.name}</p>
                <p className="mt-1 text-sm text-muted">{t.role}</p>
              </footer>
            </blockquote>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
