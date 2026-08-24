import type { TrustItem } from "@/lib/content/types";
import { Reveal } from "./motion-reveal";

export function TrustStrip({ label, items }: { label: string; items: TrustItem[] }) {
  return (
    <section aria-label={label} className="border-y border-line bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="sr-only">{label}</p>
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 0.04}
              className={`${index < 2 ? "border-b" : ""} ${index % 2 === 0 ? "border-r" : ""} border-line p-4 sm:p-5 lg:border-b-0 lg:border-r lg:px-6 lg:py-6 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0`}
            >
              <p className="font-display text-sm font-bold leading-snug tracking-tight sm:text-base">
                {item.title}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted sm:mt-2 sm:text-sm">
                {item.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
