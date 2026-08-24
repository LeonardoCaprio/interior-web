"use client";

import { Accordion } from "@heroui/react";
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
  return (
    <section id="faq" className="border-t border-line">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              {label}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
              {title.join(" ")} <span className="text-accent">{highlight}</span>
            </h2>
          </Reveal>

          <Reveal className="md:col-span-8">
            <Accordion defaultExpandedKeys={["faq-0"]} className="border-t border-line">
              {items.map((item, index) => (
                <Accordion.Item
                  key={item.q}
                  id={`faq-${index}`}
                  className="border-b border-line"
                >
                  <Accordion.Heading level={3}>
                    <Accordion.Trigger className="flex min-h-16 w-full items-center justify-between gap-4 py-5 text-left text-ink">
                      <span className="font-display text-base font-bold tracking-tight sm:text-lg">
                        {item.q}
                      </span>
                      <Accordion.Indicator className="h-9 w-9 shrink-0 rounded-full border border-line p-2 text-ink" />
                    </Accordion.Trigger>
                  </Accordion.Heading>
                  <Accordion.Panel>
                    <Accordion.Body className="max-w-2xl pb-5 leading-relaxed text-muted">
                      {item.a}
                    </Accordion.Body>
                  </Accordion.Panel>
                </Accordion.Item>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
