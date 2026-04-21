"use client";

import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MeanderMotif } from "@/components/ui/MeanderMotif";
import type { HeroContent } from "@/content/types";
import { motion } from "motion/react";

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.2, 0.7, 0.2, 1] as const } },
};

export function PageHero({ hero }: { hero: HeroContent }) {
  return (
    <section className="relative overflow-hidden bg-[color:var(--bg-elevated)] pt-16 pb-20 md:pt-24 md:pb-28 border-b border-[color:var(--border-subtle)]">
      <div className="pointer-events-none absolute -top-2 right-[-10%] w-[60%] text-[color:var(--accent-primary)] meander-bleed">
        <MeanderMotif repeats={18} />
      </div>
      <div className="container-editorial relative grid gap-8 lg:grid-cols-12">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="lg:col-span-9 flex flex-col gap-6"
        >
          <motion.div variants={fadeUp}>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="font-[var(--font-display)] text-balance leading-[1.04] tracking-[-0.018em]"
            style={{ fontSize: "clamp(2.25rem, 1.5rem + 3.2vw, 4rem)" }}
          >
            {hero.headline}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="max-w-[56ch] text-[1.02rem] leading-[1.65] text-[color:var(--ink-secondary)]"
          >
            {hero.subhead}
          </motion.p>
          <motion.div variants={fadeUp} className="mt-3 flex flex-wrap items-center gap-4">
            {hero.ctas.map((c) => (
              <Button key={c.href} href={c.href} variant={c.variant ?? "primary"} size="lg">
                {c.label}
              </Button>
            ))}
          </motion.div>
        </motion.div>

        <motion.aside
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="lg:col-span-3 lg:pl-6 lg:border-l lg:border-[color:var(--border-subtle)] flex flex-col gap-5 pt-1"
          aria-label="Pregled"
        >
          <SummaryStat label="Dugoročni zakupci" value="6+" />
          <SummaryStat label="Parcele u zoni" value="~24.000 m²" />
          <SummaryStat label="Front na Ibarskoj mag." value="150 m" />
        </motion.aside>
      </div>
    </section>
  );
}

function SummaryStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-[var(--font-mono)] text-[0.68rem] uppercase tracking-[0.18em] text-[color:var(--ink-muted)]">
        {label}
      </p>
      <p className="mt-1 font-[var(--font-display)] text-[1.75rem] leading-[1.1] tracking-[-0.015em]">
        {value}
      </p>
    </div>
  );
}
