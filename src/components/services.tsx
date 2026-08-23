import type { ServiceItem } from "@/lib/content/types";
import { Reveal } from "./motion-reveal";

export function Services({
  label,
  title,
  highlight,
  items,
}: {
  label: string;
  title: string[];
  highlight: string;
  items: ServiceItem[];
}) {
  return (
    <section id="layanan" className="bg-forest text-paper">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/60">
            {label}
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            {title.join(" ")} <span className="text-accent-soft">{highlight}</span>
          </h2>
        </Reveal>

        <div className="mt-10 space-y-6">
          {items.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 0.05}
              className="grid gap-4 border-t border-paper/20 pt-6 md:grid-cols-12 md:items-baseline"
            >
              <h3 className="font-display text-xl font-bold tracking-tight md:col-span-3">
                {item.title}
              </h3>
              <p className="max-w-xl text-paper/70 md:col-span-4">{item.body}</p>
              <ul className="flex flex-wrap gap-2 md:col-span-5 md:justify-end">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="rounded-full border border-paper/30 px-3 py-1 text-xs text-paper/80"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
