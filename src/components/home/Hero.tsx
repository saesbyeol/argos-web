"use client";

import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { HeroContent } from "@/content/types";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useRef } from "react";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.2, 0.7, 0.2, 1] as const },
  },
};
const fadeUpSlow = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] as const, delay: 0.1 },
  },
};

/**
 * Editorial split hero — copy on the left in the cream surface, the
 * headquarters photograph in a tall right-side panel. The photo gets a
 * subtle parallax (translates ~12% as the section scrolls past), and a
 * mono caption sits bottom-left over the bottom of the image.
 *
 * Both locales use the same component; copy + aside metadata come from
 * each locale's content file.
 */
export function Hero({ hero }: { hero: HeroContent }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const y = reduceMotion ? "0%" : rawY;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[color:var(--bg-base)] pt-12 pb-16 md:pt-20 md:pb-24"
    >
      <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left column — copy + CTAs + bottom metadata row */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="lg:col-span-7 flex flex-col"
        >
          <motion.div variants={fadeUp}>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-8 font-[var(--font-display)] font-normal text-balance leading-[1.02] tracking-[-0.018em] text-[color:var(--ink-primary)]"
            style={{ fontSize: "var(--fs-display)" }}
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-[52ch] text-[1.02rem] leading-[1.65] text-[color:var(--ink-secondary)]"
          >
            {hero.subhead}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            {hero.ctas.map((cta) => (
              <Button
                key={cta.href}
                href={cta.href}
                variant={cta.variant ?? "primary"}
                size="lg"
              >
                {cta.label}
              </Button>
            ))}
          </motion.div>

          {/* Bottom metadata strip — three items in a row, divided from
              the CTAs by a hairline. Wraps to two then one column on
              narrow viewports. */}
          {hero.aside && (
            <motion.dl
              variants={fadeUp}
              aria-label={hero.aside.ariaLabel}
              className="mt-14 grid grid-cols-1 gap-x-10 gap-y-6 border-t border-[color:var(--border-subtle)] pt-8 sm:grid-cols-2 md:grid-cols-3"
            >
              {hero.aside.items.map((item, i) => (
                <div key={i} className="flex flex-col gap-2">
                  <dt className="font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.18em] text-[color:var(--ink-muted)]">
                    {item.label}
                  </dt>
                  <dd className="text-[0.95rem] leading-[1.5] text-[color:var(--ink-primary)] max-w-[28ch]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          )}
        </motion.div>

        {/* Right column — headquarters photo panel with parallax */}
        {hero.backdrop && (
          <motion.figure
            variants={fadeUpSlow}
            initial="hidden"
            animate="show"
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[color:var(--ink-primary)]/5 lg:aspect-auto lg:h-full lg:min-h-[640px]">
              <motion.div
                style={{ y, position: "absolute", inset: 0 }}
                className="scale-105"
              >
                <Image
                  src={hero.backdrop.src}
                  alt={hero.backdrop.alt || "Sedište Argos Emporio Grupe"}
                  fill
                  priority
                  // Bumped from the 100vw / 560px estimate to higher
                  // breakpoints — the panel never exceeds ~720px wide on
                  // any viewport, but giving the picker bigger sizes
                  // makes Next request the full-resolution variant from
                  // the optimiser, which preserves more detail.
                  sizes="(max-width: 1024px) 100vw, 720px"
                  // q=90 keeps fine detail (sky gradient + façade
                  // brickwork) that AVIF flattens at the default q=75.
                  quality={90}
                  className="object-cover"
                  // The building sits right-of-centre in the source frame;
                  // shift focus rightward so it stays centred when the
                  // landscape photo is cropped into the portrait panel.
                  style={{ objectPosition: "66% 45%" }}
                />
              </motion.div>
              {/* Bottom gradient just inside the frame so the caption
                  remains legible regardless of which slice of the photo
                  the parallax exposes. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[35%]"
                style={{
                  background:
                    "linear-gradient(to top, rgba(15,25,34,0.55) 0%, rgba(15,25,34,0.10) 70%, rgba(15,25,34,0) 100%)",
                }}
              />
              {hero.backdrop.caption && (
                <figcaption className="absolute left-5 bottom-4 font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.18em] text-[color:var(--ink-on-inverse)]">
                  {hero.backdrop.caption}
                </figcaption>
              )}
            </div>
          </motion.figure>
        )}
      </div>
    </section>
  );
}
