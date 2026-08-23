"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, MapPin, CalendarBlank, Clock, Wrench } from "@phosphor-icons/react";
import type { Project } from "@/lib/content/types";

export function ProjectModal({
  project,
  onClose,
  labels,
}: {
  project: Project | null;
  onClose: () => void;
  labels: { process: string };
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="overlay"
          className="fixed inset-0 z-[70] overflow-y-auto overscroll-contain bg-ink/60 p-4 backdrop-blur-sm sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            className="relative mx-auto my-8 w-full max-w-3xl overflow-hidden rounded-xl bg-paper shadow-2xl"
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                width={project.image.width}
                height={project.image.height}
                sizes="(max-width: 768px) 100vw, 768px"
                className="h-56 w-full object-cover sm:h-80"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-ink/70 text-white backdrop-blur transition-transform hover:scale-105"
              >
                <X size={18} aria-hidden />
              </button>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/70 to-transparent p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/80">
                  {project.category}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {project.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={15} aria-hidden /> {project.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarBlank size={15} aria-hidden /> {project.year}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={15} aria-hidden /> {project.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Wrench size={15} aria-hidden /> {project.scope}
                </span>
              </div>

              <p className="mt-5 leading-relaxed text-ink">{project.about}</p>

              {project.gallery.length > 0 && (
                <div className="mt-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                    {labels.process}
                  </p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    {project.gallery.map((img, i) => (
                      <motion.figure
                        key={img.src}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.15 + i * 0.08,
                          duration: 0.4,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="overflow-hidden rounded-lg border border-line"
                      >
                        <Image
                          src={img.src}
                          alt={img.alt}
                          width={900}
                          height={680}
                          sizes="(max-width: 640px) 100vw, 33vw"
                          className="h-36 w-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                        <figcaption className="bg-white px-3 py-2 text-xs text-muted">
                          {img.alt}
                        </figcaption>
                      </motion.figure>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
