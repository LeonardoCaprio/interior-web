"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { Hero } from "@/lib/content/types";

export function Hero(props: Hero) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 500], [0, 40]);
  const headline = `${props.title.join(" ")} ${props.highlight}`;
  const words = headline.split(" ");

  const fadeUp = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-10 sm:px-6 md:grid-cols-2 md:items-center md:gap-12 md:pb-24 md:pt-20">
      <div>
        <motion.p
          {...fadeUp(0)}
          className="text-xs font-semibold uppercase tracking-[0.18em] text-muted"
        >
          {props.eyebrow}
        </motion.p>
        <h1 className="mt-4 font-display text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl">
          {words.map((word, i) => {
            const isHighlight = word === props.highlight;
            return (
              <motion.span
                key={`${word}-${i}`}
                className={
                  isHighlight ? "mr-2 inline-block text-accent" : "mr-2 inline-block"
                }
                {...(reduce
                  ? {}
                  : {
                      initial: { opacity: 0, y: 32 },
                      animate: { opacity: 1, y: 0 },
                      transition: {
                        duration: 0.6,
                        delay: 0.1 + i * 0.09,
                        ease: [0.16, 1, 0.3, 1],
                      },
                    })}
              >
                {word}
              </motion.span>
            );
          })}
        </h1>
        <motion.p
          {...fadeUp(0.35)}
          className="mt-5 max-w-lg text-base leading-relaxed text-muted"
        >
          {props.intro}
        </motion.p>
        <motion.div {...fadeUp(0.45)} className="mt-8 flex flex-wrap gap-3">
          <a
            href="#konsultasi"
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-transform active:scale-[0.98]"
          >
            {props.ctaLabel}
          </a>
          <a
            href="#portofolio"
            className="rounded-full border border-ink px-6 py-3 text-sm font-semibold transition-colors hover:bg-ink hover:text-paper"
          >
            {props.secondaryLabel}
          </a>
        </motion.div>
      </div>

      <motion.div
        style={reduce ? undefined : { y: imgY }}
        {...(reduce
          ? {}
          : {
              initial: { opacity: 0, scale: 0.97 },
              animate: { opacity: 1, scale: 1 },
              transition: { duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] },
            })}
        className="relative overflow-hidden rounded-xl"
      >
        <Image
          src={props.image.src}
          alt={props.image.alt}
          width={props.image.width}
          height={props.image.height}
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="h-auto w-full object-cover"
        />
      </motion.div>
    </section>
  );
}
