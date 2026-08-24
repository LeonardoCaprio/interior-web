import type { ProcessStep } from "@/lib/content/types";
import { Reveal } from "./motion-reveal";

export function Process({
  label,
  title,
  highlight,
  steps,
}: {
  label: string;
  title: string[];
  highlight: string;
  steps: ProcessStep[];
}) {
  return (
    <section id="proses" className="border-t border-line">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            {label}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            {title.join(" ")} <span className="text-accent">{highlight}</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.05}>
              <div className="relative">
                <div aria-hidden className="h-1 rounded-full bg-accent" />
                <div className="mt-5">
                  <span className="font-display text-sm font-bold text-accent">
                    {step.number}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
