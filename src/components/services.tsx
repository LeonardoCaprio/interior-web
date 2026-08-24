import type { ServiceItem } from "@/lib/content/types";
import { IconArrowUpRight as ArrowUpRight } from "@tabler/icons-react";
import { Link } from "@/i18n/navigation";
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
    <section id="layanan" className="border-b border-line bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <Reveal className="max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            {label}
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.035em] sm:text-5xl">
            {title.join(" ")} <span className="text-accent">{highlight}</span>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 0.05}
              className="flex h-full flex-col bg-paper p-6 sm:p-8"
            >
              <span className="font-display text-sm font-bold text-accent">
                0{i + 1}
              </span>
              <h3 className="mt-8 font-display text-2xl font-bold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{item.body}</p>
              <ul className="mt-6 space-y-2 text-sm">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 border-t border-line pt-2"
                  >
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />{" "}
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href={`/layanan/${item.slug}`}
                className="mt-8 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-accent hover:text-ink"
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
