"use client";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";
import type { HeroContent } from "@/content/types";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.2, 0.7, 0.2, 1] as const },
  },
};

/**
 * Bold full-bleed hero. The headquarters photograph carries the section
 * edge-to-edge with parallax; the type sits on top in cream/white with a
 * pair of dark vignettes for legibility — one at the top behind the nav,
 * one along the bottom feeding into the trust bar that follows. Every
 * other section on the page reverts to the warm cream surface.
 */
export function Hero({ hero }: { hero: HeroContent }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  // Image translates downward slightly slower than the page scrolls.
  // Container is `scale-110` so the translate doesn't expose the bg color.
  const rawY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const y = reduceMotion ? "0%" : rawY;

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[color:var(--bg-inverse)] text-[color:var(--ink-on-inverse)] min-h-[min(880px,100svh)] flex items-end"
      // The section pulls up under the fixed nav (which is 64/72px tall) so
      // the photograph reads as a true full-bleed plate.
    >
      {hero.backdrop && (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 pointer-events-none"
        >
          <motion.div
            style={{ y, position: "absolute", inset: 0 }}
            className="scale-110"
          >
            <Image
              src={hero.backdrop.src}
              alt={hero.backdrop.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: "center 40%" }}
            />
          </motion.div>
          {/* Dark plate underneath the photo so any transparency reads
              as warm shadow, not a hard cream edge. */}
          <div className="absolute inset-0 bg-[color:var(--bg-inverse)]/0" />
          {/* Top wash — for nav legibility against any sky. */}
          <div
            className="absolute inset-x-0 top-0 h-[40%]"
            style={{
              background:
                "linear-gradient(to bottom, rgba(15,25,34,0.62) 0%, rgba(15,25,34,0.30) 50%, rgba(15,25,34,0) 100%)",
            }}
          />
          {/* Bottom wash — feeds the eye into the next section without a
              hard edge. */}
          <div
            className="absolute inset-x-0 bottom-0 h-[55%]"
            style={{
              background:
                "linear-gradient(to top, rgba(15,25,34,0.78) 0%, rgba(15,25,34,0.45) 35%, rgba(15,25,34,0.10) 75%, rgba(15,25,34,0) 100%)",
            }}
          />
          {/* Left edge wash — extra readability for the headline. */}
          <div
            className="absolute inset-y-0 left-0 w-[55%] hidden md:block"
            style={{
              background:
                "linear-gradient(to right, rgba(15,25,34,0.55) 0%, rgba(15,25,34,0.20) 55%, rgba(15,25,34,0) 100%)",
            }}
          />
          {/* Faint Byzantine-red multiply pulls the sunset photo into the
              page palette without becoming a duotone. */}
          <div className="absolute inset-0 mix-blend-multiply bg-[color:var(--accent-primary)]/[0.06]" />
        </div>
      )}

      <div className="container-editorial relative z-10 w-full pt-32 pb-20 md:pt-40 md:pb-24">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid gap-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-8 flex flex-col gap-8">
            <motion.div variants={fadeUp}>
              <Eyebrow tone="inverse">{hero.eyebrow}</Eyebrow>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-[var(--font-display)] font-normal text-balance leading-[1.02] tracking-[-0.02em] text-[color:var(--ink-on-inverse)]"
              style={{ fontSize: "var(--fs-display)" }}
            >
              {hero.headline}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="max-w-[58ch] text-[1.05rem] leading-[1.65] text-[color:var(--ink-on-inverse)]/85"
            >
              {hero.subhead}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-2 flex flex-wrap items-center gap-3"
            >
              {hero.ctas.map((cta, i) => (
                <HeroCta
                  key={cta.href}
                  href={cta.href}
                  variant={i === 0 ? "primary" : "secondary"}
                >
                  {cta.label}
                </HeroCta>
              ))}
            </motion.div>
          </div>

          {hero.aside && (
            <motion.aside
              variants={fadeUp}
              className="lg:col-span-4 lg:pl-6 lg:border-l lg:border-[color:var(--ink-on-inverse)]/20"
              aria-label={hero.aside.ariaLabel}
            >
              <div className="flex flex-col gap-7 pt-1">
                {hero.aside.items.map((item, i) => (
                  <div key={i}>
                    <p className="font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.18em] text-[color:var(--ink-on-inverse)]/60">
                      {item.label}
                    </p>
                    <p
                      className={
                        i === 0
                          ? "mt-2 font-[var(--font-display)] text-[1.15rem] leading-[1.35] text-[color:var(--ink-on-inverse)]"
                          : "mt-2 text-[0.95rem] leading-[1.55] text-[color:var(--ink-on-inverse)]/85"
                      }
                    >
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </motion.aside>
          )}
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Hero CTA — light-on-image variant of the global Button. We don't reuse
 * Button directly because every dark-hero treatment needs custom contrast,
 * and overriding the global Button's tokens with `!important` everywhere
 * is messier than a small purpose-built component.
 */
function HeroCta({
  href,
  variant,
  children,
}: {
  href: string;
  variant: "primary" | "secondary";
  children: React.ReactNode;
}) {
  const base =
    "group inline-flex items-center gap-2 h-12 px-6 text-[0.82rem] font-[var(--font-sans)] font-medium tracking-[0.04em] uppercase whitespace-nowrap transition-colors duration-[var(--dur-med)] ease-[var(--ease-out)]";
  const variants = {
    primary:
      "bg-[color:var(--bg-base)] text-[color:var(--ink-primary)] border border-[color:var(--bg-base)] hover:bg-[color:var(--accent-secondary)] hover:border-[color:var(--accent-secondary)] hover:text-[color:var(--ink-primary)]",
    secondary:
      "bg-transparent text-[color:var(--ink-on-inverse)] border border-[color:var(--ink-on-inverse)]/70 hover:bg-[color:var(--ink-on-inverse)] hover:text-[color:var(--ink-primary)] hover:border-[color:var(--ink-on-inverse)]",
  } as const;
  return (
    <Link href={href} className={cn(base, variants[variant])}>
      {children}
      <svg
        aria-hidden="true"
        width="14"
        height="10"
        viewBox="0 0 14 10"
        className="translate-x-0 transition-transform duration-[var(--dur-med)] ease-[var(--ease-out)] group-hover:translate-x-1"
      >
        <path
          d="M0 5h12M8 1l4 4-4 4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="square"
        />
      </svg>
    </Link>
  );
}
