"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { IconArrowUpRight as ArrowUpRight, IconEye as Eye } from "@tabler/icons-react";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/lib/content/types";
import { MeasureLine } from "./measure-line";
import { Reveal } from "./motion-reveal";
import { ProjectModal } from "./project-modal";

export function Work({
  label,
  title,
  highlight,
  detailLabel,
  processLabel,
  projects,
}: {
  label: string;
  title: string[];
  highlight: string;
  filterAll: string;
  filterResidential: string;
  filterCommercial: string;
  detailLabel: string;
  processLabel: string;
  projects: Project[];
}) {
  const [active, setActive] = useState<Project | null>(null);
  const reduce = useReducedMotion();

  return (
    <section id="portofolio" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
      <Reveal className="max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          {label}
        </p>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.035em] sm:text-5xl">
          {title.join(" ")} <span className="text-accent">{highlight}</span>
        </h2>
        <MeasureLine className="mt-5 max-w-xs" />
      </Reveal>

      <motion.ul className="mt-10 grid gap-6 sm:grid-cols-2">
        {projects.map((project, index) => (
          <motion.li
            key={project.slug}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="group relative overflow-hidden rounded-xl border border-line bg-surface"
          >
            <Link href={"/proyek/" + project.slug} className="block">
              <div className="relative overflow-hidden">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  width={project.image.width}
                  height={project.image.height}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-[1.025] sm:h-72"
                />
                <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1.5 text-xs font-semibold backdrop-blur">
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
                <div className="mt-1 flex items-end justify-between gap-4">
                  <p className="text-sm text-muted">{project.location}</p>
                  <ArrowUpRight
                    size={17}
                    aria-hidden
                    className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </div>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setActive(project)}
              aria-label={detailLabel + ": " + project.title}
              className="absolute right-3 top-[13.75rem] flex h-11 w-11 items-center justify-center rounded-full bg-ink/80 text-white opacity-100 backdrop-blur transition-all hover:scale-105 sm:top-[15.75rem] lg:opacity-0 lg:group-hover:opacity-100 lg:focus:opacity-100"
            >
              <Eye size={18} aria-hidden />
            </button>
          </motion.li>
        ))}
      </motion.ul>

      <ProjectModal
        project={active}
        onClose={() => setActive(null)}
        labels={{ process: processLabel, detail: detailLabel }}
      />
    </section>
  );
}
