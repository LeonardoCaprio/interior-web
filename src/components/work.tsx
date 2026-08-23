"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/lib/content/types";
import { MeasureLine } from "./measure-line";
import { Reveal } from "./motion-reveal";

type FilterKey = "all" | "residential" | "commercial";

export function Work({
  label,
  title,
  highlight,
  filterAll,
  filterResidential,
  filterCommercial,
  projects,
}: {
  label: string;
  title: string[];
  highlight: string;
  filterAll: string;
  filterResidential: string;
  filterCommercial: string;
  projects: Project[];
}) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const reduce = useReducedMotion();

  const filters: { key: FilterKey; label: string }[] = [
    { key: "all", label: filterAll },
    { key: "residential", label: filterResidential },
    { key: "commercial", label: filterCommercial },
  ];

  const visible =
    filter === "all" ? projects : projects.filter((p) => p.categoryKey === filter);

  return (
    <section id="portofolio" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          {label}
        </p>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
          {title.join(" ")} <span className="text-accent">{highlight}</span>
        </h2>
        <MeasureLine className="mt-5 max-w-xs" />
      </Reveal>

      <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            aria-pressed={filter === f.key}
            className={
              filter === f.key
                ? "rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper"
                : "rounded-full border border-line px-4 py-2 text-sm font-semibold transition-colors hover:border-ink"
            }
          >
            {f.label}
          </button>
        ))}
      </Reveal>

      <motion.ul layout={!reduce} className="mt-8 grid gap-6 sm:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project, i) => (
            <motion.li
              key={project.title}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="group overflow-hidden rounded-xl border border-line bg-white"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  width={project.image.width}
                  height={project.image.height}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-72"
                />
                <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1 text-xs font-semibold">
                  {project.category}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-lg font-bold tracking-tight">
                    {project.title}
                  </h3>
                  <span className="text-sm text-muted">{project.year}</span>
                </div>
                <p className="mt-1 text-sm text-muted">{project.location}</p>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}
