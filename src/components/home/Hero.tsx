"use client";

import { Button } from "@/components/ui/Button";
import { MeanderMotif } from "@/components/ui/MeanderMotif";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { HeroContent } from "@/content/types";
import { motion } from "motion/react";

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.2, 0.7, 0.2, 1] as const } },
};

export function Hero({ hero }: { hero: HeroContent }) {
  return (
    <section className="relative overflow-hidden pt-16 pb-24 md:pt-28 md:pb-36 grain-overlay">
      {/* Subtle Greek-key meander bands, top-right and bottom-left — 4.5% opacity */}
      <div className="pointer-events-none absolute -top-6 right-[-8%] w-[70%] text-[color:var(--accent-primary)] meander-bleed">
        <MeanderMotif repeats={22} />
      </div>
      <div className="pointer-events-none absolute -bottom-2 left-[-12%] w-[70%] rotate-180 text-[color:var(--ink-primary)] meander-bleed">
        <MeanderMotif repeats={22} />
      </div>

      {/* A thin vertical Byzantine red rule at the very left of the content,
          hairline, functions as a typographic anchor for the hero. */}
      <div className="container-editorial relative">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid gap-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-8 flex flex-col gap-8">
            <motion.div variants={fadeUp}>
              <Eyebrow>{hero.eyebrow}</Eyebrow>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-[var(--font-display)] font-normal text-balance leading-[1.02] tracking-[-0.018em]"
              style={{ fontSize: "var(--fs-display)" }}
            >
              {hero.headline}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="max-w-[56ch] text-[1.08rem] leading-[1.65] text-[color:var(--ink-secondary)]"
            >
              {hero.subhead}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-2 flex flex-wrap items-center gap-4">
              {hero.ctas.map((cta) => (
                <Button key={cta.href} href={cta.href} variant={cta.variant ?? "primary"} size="lg">
                  {cta.label}
                </Button>
              ))}
            </motion.div>
          </div>

          {/* Right-rail metadata — gives the hero an asymmetric, editorial weight. */}
          <motion.aside
            variants={fadeUp}
            className="lg:col-span-4 lg:pl-10 lg:border-l lg:border-[color:var(--border-subtle)]"
            aria-label="Kontekst"
          >
            <div className="flex flex-col gap-7 pt-2">
              <div>
                <p className="font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.18em] text-[color:var(--ink-muted)]">
                  Sedište
                </p>
                <p className="mt-2 font-[var(--font-display)] text-[1.15rem] leading-[1.35]">
                  Lazarevac, 25 km od Beograda
                </p>
              </div>
              <div>
                <p className="font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.18em] text-[color:var(--ink-muted)]">
                  Poreklo imena
                </p>
                <p className="mt-2 text-[0.95rem] text-[color:var(--ink-secondary)] leading-[1.6]">
                  Argos Orestiko, Kastorijska oblast, severna Grčka.
                </p>
              </div>
              <div>
                <p className="font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.18em] text-[color:var(--ink-muted)]">
                  Pravac
                </p>
                <p className="mt-2 text-[0.95rem] text-[color:var(--ink-secondary)] leading-[1.6]">
                  Maloprodaja i veleprodaja, HoReCa, nekretnine, uvoz.
                </p>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      </div>
    </section>
  );
}
