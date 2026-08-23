import type { WhyItem } from "@/lib/content/types";
import { MeasureLine } from "./measure-line";
import { Reveal } from "./motion-reveal";

export function Why({
  label,
  title,
  highlight,
  items,
}: {
  label: string;
  title: string[];
  highlight: string;
  items: WhyItem[];
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          {label}
        </p>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
          {title.join(" ")} <span className="text-accent">{highlight}</span>
        </h2>
        <MeasureLine className="mt-5 max-w-xs" />
      </Reveal>

      <div className="mt-10 space-y-0">
        {items.map((item, i) => (
          <Reveal
            key={item.number}
            delay={i * 0.05}
            className="grid gap-4 border-t border-line py-6 md:grid-cols-12 md:items-baseline"
          >
            <span className="font-display text-sm font-extrabold text-accent md:col-span-1">
              {item.number}
            </span>
            <h3 className="font-display text-xl font-bold tracking-tight md:col-span-3">
              {item.title}
            </h3>
            <p className="max-w-xl text-muted md:col-span-8">{item.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
