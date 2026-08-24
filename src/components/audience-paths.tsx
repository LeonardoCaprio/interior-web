import { IconArrowUpRight as ArrowUpRight } from "@tabler/icons-react";
import { Link } from "@/i18n/navigation";
import type { AudienceItem } from "@/lib/content/types";
import { Reveal } from "./motion-reveal";

export function AudiencePaths({
  label,
  title,
  highlight,
  items,
}: {
  label: string;
  title: string[];
  highlight: string;
  items: AudienceItem[];
}) {
  return (
    <section className="bg-forest text-paper">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <Reveal className="max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/60">
            {label}
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.035em] sm:text-5xl">
            {title.join(" ")} <span className="text-accent-warm">{highlight}</span>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-paper/20 bg-paper/20 md:grid-cols-2">
          {items.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 0.06}
              className="bg-forest p-6 sm:p-8"
            >
              <p className="font-display text-2xl font-bold tracking-tight">
                {item.title}
              </p>
              <p className="mt-3 max-w-lg leading-relaxed text-paper/70">{item.body}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="rounded-full border border-paper/25 px-3 py-1.5 text-xs text-paper/80"
                  >
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href={item.href}
                className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent-warm hover:text-white"
              >
                {item.title} <ArrowUpRight size={16} aria-hidden />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
