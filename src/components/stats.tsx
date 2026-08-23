import type { Stat } from "@/lib/content/types";
import { Reveal } from "./motion-reveal";

export function Stats({ items }: { items: Stat[] }) {
  return (
    <section className="border-y border-line bg-paper">
      <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-line px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6">
        {items.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08} className="py-8 text-center">
            <p className="font-display text-5xl font-extrabold tracking-tight">
              {stat.value}
            </p>
            <p className="mt-2 text-sm text-muted">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
