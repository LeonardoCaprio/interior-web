"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus, Minus } from "@phosphor-icons/react";
import type { FaqItem } from "@/lib/content/types";
import { Reveal } from "./motion-reveal";

export function Faq({
  label,
  title,
  highlight,
  items,
}: {
  label: string;
  title: string[];
  highlight: string;
  items: FaqItem[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section id="faq" className="border-t border-line">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              {label}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {title.join(" ")} <span className="text-accent">{highlight}</span>
            </h2>
          </Reveal>

          <div className="md:col-span-8">
            {items.map((item, i) => {
              const open = openIndex === i;
              return (
                <Reveal key={item.q} delay={i * 0.04} className="border-t border-line">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-display text-base font-bold tracking-tight sm:text-lg">
                      {item.q}
                    </span>
                    <motion.span
                      aria-hidden
                      animate={open ? { rotate: 180 } : { rotate: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line"
                    >
                      {open ? <Minus size={14} /> : <Plus size={14} />}
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 leading-relaxed text-muted">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
