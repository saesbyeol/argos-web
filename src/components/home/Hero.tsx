"use client";

import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { HeroContent } from "@/content/types";
import { motion } from "motion/react";
import Image from "next/image";

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.2, 0.7, 0.2, 1] as const } },
};
const fadeUpSlow = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.2, 0.7, 0.2, 1] as const, delay: 0.15 } },
};

export function Hero({ hero }: { hero: HeroContent }) {
  return (
    <section className="relative overflow-hidden pt-16 pb-24 md:pt-28 md:pb-36 grain-overlay">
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

        {/* Headquarters — Lazarevac. Real photo, sunset-lit, the
            ARGOS EMPORIO Group wordmark legible on the facade. Acts as
            the signature visual of the hero and the LCP image. */}
        <motion.figure
          variants={fadeUpSlow}
          initial="hidden"
          animate="show"
          className="relative mt-16 md:mt-20"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-[color:var(--border-subtle)] bg-[color:var(--ink-primary)]/5">
            <Image
              src="/headquarters-lazarevac.jpg"
              alt="Sedište Argos Emporio Grupe u Lazarevcu pri zalasku sunca — fasada sa natpisom ARGOS EMPORIO Group"
              fill
              priority
              sizes="(max-width: 1360px) 100vw, 1360px"
              className="object-cover"
            />
            {/* Hairline frame inset — institutional feel */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 border border-[color:var(--bg-base)]/15"
            />
          </div>
          <figcaption className="mt-4 flex flex-col gap-1 text-[color:var(--ink-secondary)] sm:flex-row sm:items-baseline sm:justify-between">
            <span className="font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.18em] text-[color:var(--ink-muted)]">
              Sedište · Ibarski put 2, Lazarevac
            </span>
            <span className="font-[var(--font-display)] italic text-[0.95rem]">
              25 km od centra Beograda · 33 godine na istoj adresi
            </span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
