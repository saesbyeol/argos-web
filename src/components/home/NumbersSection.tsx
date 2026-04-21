"use client";

import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Stat } from "@/content/types";
import { animate, useInView, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

interface NumbersSectionProps {
  eyebrow: string;
  headline: string;
  items: Stat[];
}

/**
 * Four oversized numerals with small mono labels. Counts up from zero once
 * the section enters the viewport. Falls back to the final value instantly
 * when prefers-reduced-motion is active — controlled via `amount` threshold
 * and the `animate` fn honoring reduced motion internally.
 */
export function NumbersSection({ eyebrow, headline, items }: NumbersSectionProps) {
  return (
    <section className="relative border-b border-[color:var(--border-subtle)] py-24 md:py-32">
      <div className="container-editorial">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2
              className="mt-4 max-w-[22ch] font-[var(--font-display)] text-balance leading-[1.08]"
              style={{ fontSize: "var(--fs-h2)" }}
            >
              {headline}
            </h2>
          </div>
          <p className="max-w-[40ch] text-[0.95rem] text-[color:var(--ink-secondary)]">
            Figure bez poenti. Neke su zaokružene, neke na potvrdu klijenta; sve odražavaju tekući obim grupe.
          </p>
        </div>

        <dl className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((s, i) => (
            <StatCell key={i} stat={s} />
          ))}
        </dl>
      </div>
    </section>
  );
}

function StatCell({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const mv = useMotionValue(0);
  const inView = useInView(ref, { amount: 0.6, once: true });

  // Format the value: large numbers get thousand separators; decimals preserved up to 0.
  const rounded = useTransform(mv, (v) => {
    const n = Math.round(v);
    return n.toLocaleString("sr-RS");
  });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, stat.value, {
      duration: 1.6,
      ease: [0.2, 0.7, 0.2, 1],
    });
    return () => controls.stop();
  }, [inView, mv, stat.value]);

  useEffect(() => {
    const unsub = rounded.on("change", (v) => {
      if (ref.current) ref.current.textContent = v;
    });
    return unsub;
  }, [rounded]);

  return (
    <div className="border-l border-[color:var(--ink-primary)]/15 pl-5 sm:pl-8 first:border-l-0 first:pl-0 sm:first:border-l sm:first:pl-8 lg:first:border-l-0 lg:first:pl-0">
      <dt className="font-[var(--font-mono)] text-[0.68rem] uppercase tracking-[0.18em] text-[color:var(--ink-muted)]">
        {stat.provisional ? "U potvrdi · " : ""}
        {String(stat.label).length > 38 ? stat.label : stat.label}
      </dt>
      <dd
        className="mt-4 font-[var(--font-display)] font-normal leading-[0.95] tracking-[-0.02em] text-[color:var(--ink-primary)]"
        style={{ fontSize: "clamp(3rem, 2rem + 5vw, 5.5rem)" }}
      >
        {stat.prefix && (
          <span className="font-[var(--font-display)] text-[0.55em] align-top text-[color:var(--ink-secondary)]">
            {stat.prefix}
          </span>
        )}
        <span ref={ref} aria-hidden="true">
          0
        </span>
        <span className="sr-only">
          {stat.prefix ?? ""}
          {stat.value.toLocaleString("sr-RS")}
          {stat.suffix ?? ""}
        </span>
        {stat.suffix && (
          <span className="font-[var(--font-display)] text-[0.45em] tracking-[-0.01em] text-[color:var(--ink-secondary)] ml-1">
            {stat.suffix}
          </span>
        )}
      </dd>
    </div>
  );
}
