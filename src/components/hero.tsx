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
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-12 sm:px-6 md:grid-cols-2 md:items-center md:gap-12 md:pb-24 md:pt-20 lg:gap-16">
      <div>
        <motion.p
          {...fadeUp(0)}
          className="text-xs font-semibold uppercase tracking-[0.18em] text-muted"
        >
          {props.eyebrow}
        </motion.p>
        <h1 className="mt-4 font-display text-5xl font-bold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-7xl xl:text-[5rem]">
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
                      initial: { y: 20 },
                      animate: { y: 0 },
                      transition: {
                        duration: 0.42,
                        delay: 0.06 + i * 0.05,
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
          {...fadeUp(0.18)}
          className="mt-5 max-w-lg text-base leading-relaxed text-muted"
        >
          {props.intro}
        </motion.p>
        <motion.div {...fadeUp(0.24)} className="mt-8 flex flex-wrap gap-3">
          <a
            href="#konsultasi"
            data-track="hero-primary-cta"
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-transform active:scale-[0.98]"
          >
            {props.ctaLabel}
          </a>
          <a
            href="#portofolio"
            data-track="hero-secondary-cta"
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
              initial: { scale: 0.985, clipPath: "inset(0 0 10% 0 round 0.75rem)" },
              animate: { scale: 1, clipPath: "inset(0 0 0% 0 round 0.75rem)" },
              transition: { duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] },
            })}
        className="relative overflow-hidden rounded-xl bg-line"
      >
        <Image
          src={props.image.src}
          alt={props.image.alt}
          width={props.image.width}
          height={props.image.height}
          priority
          loading="eager"
          sizes="(max-width: 768px) 100vw, 50vw"
          className="h-auto w-full object-cover"
        />
        <div className="absolute bottom-3 left-3 rounded-full bg-ink/75 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur">
          RR / Pekanbaru
        </div>
      </motion.div>
    </section>
  );
}
