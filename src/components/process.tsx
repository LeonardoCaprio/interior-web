"use client";

import { motion, useReducedMotion } from "framer-motion";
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
  const reduce = useReducedMotion();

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

        <div className="mt-12 grid gap-8 md:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.1}>
              <div className="relative">
                <motion.div
                  aria-hidden
                  className="relative h-1 overflow-hidden rounded-full bg-line"
                >
                  <motion.span
                    className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-accent"
                    {...(reduce
                      ? {}
                      : {
                          initial: { scaleX: 0 },
                          whileInView: { scaleX: 1 },
                          viewport: { once: true },
                          transition: {
                            duration: 0.8,
                            delay: 0.2 + i * 0.18,
                            ease: [0.16, 1, 0.3, 1],
                          },
                        })}
                  />
                </motion.div>
                <div className="mt-5">
                  <motion.span
                    className="font-display text-sm font-bold text-accent"
                    {...(reduce
                      ? {}
                      : {
                          initial: { opacity: 0, x: -8 },
                          whileInView: { opacity: 1, x: 0 },
                          viewport: { once: true },
                          transition: { delay: 0.3 + i * 0.18, duration: 0.4 },
                        })}
                  >
                    {step.number}
                  </motion.span>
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
