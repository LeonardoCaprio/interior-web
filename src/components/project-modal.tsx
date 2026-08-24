"use client";

import Image from "next/image";
import { Modal } from "@heroui/react";
import {
  IconArrowUpRight as ArrowUpRight,
  IconCalendar as CalendarBlank,
  IconClock as Clock,
  IconMapPin as MapPin,
  IconTool as Wrench,
  IconX as X,
} from "@tabler/icons-react";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/lib/content/types";

export function ProjectModal({
  project,
  onClose,
  labels,
}: {
  project: Project | null;
  onClose: () => void;
  labels: { process: string; detail: string };
}) {
  return (
    <Modal.Backdrop
      isOpen={Boolean(project)}
      onOpenChange={(isOpen) => {
        if (!isOpen) onClose();
      }}
      variant="blur"
      className="bg-ink/65"
    >
      <Modal.Container
        size="lg"
        scroll="outside"
        placement="center"
        className="p-4 sm:p-8"
      >
        {project && (
          <Modal.Dialog
            aria-label={project.title}
            aria-describedby="project-description"
            className="relative mx-auto w-full max-w-3xl overflow-hidden rounded-xl bg-paper text-ink shadow-2xl"
          >
            <div className="relative">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                width={project.image.width}
                height={project.image.height}
                loading="eager"
                sizes="(max-width: 768px) 100vw, 768px"
                className="h-56 w-full object-cover sm:h-80"
              />
              <Modal.CloseTrigger
                aria-label="Close"
                onPress={onClose}
                className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-ink/75 text-white backdrop-blur transition-transform hover:scale-105"
              >
                <X size={18} aria-hidden />
              </Modal.CloseTrigger>
              <Modal.Header className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-5 pt-16 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/80">
                  {project.category}
                </p>
                <Modal.Heading className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  {project.title}
                </Modal.Heading>
              </Modal.Header>
            </div>

            <Modal.Body className="p-6 sm:p-8">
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

              <p id="project-description" className="mt-5 leading-relaxed text-ink">
                {project.about}
              </p>

              {project.gallery.length > 0 && (
                <div className="mt-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                    {labels.process}
                  </p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    {project.gallery.map((image) => (
                      <figure
                        key={image.src}
                        className="overflow-hidden rounded-lg border border-line"
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          width={900}
                          height={680}
                          sizes="(max-width: 640px) 100vw, 33vw"
                          className="h-36 w-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                        <figcaption className="bg-surface px-3 py-2 text-xs text-muted">
                          {image.alt}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}
            </Modal.Body>

            <Modal.Footer className="border-t border-line px-6 py-5 sm:px-8">
              <Link
                href={"/proyek/" + project.slug}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white"
              >
                {labels.detail} <ArrowUpRight size={16} aria-hidden />
              </Link>
            </Modal.Footer>
          </Modal.Dialog>
        )}
      </Modal.Container>
    </Modal.Backdrop>
  );
}
