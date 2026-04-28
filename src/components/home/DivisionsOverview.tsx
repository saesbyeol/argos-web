"use client";

import { Eyebrow } from "@/components/ui/Eyebrow";
import type { DivisionSummary } from "@/content/types";
import type { Locale } from "@/lib/utils";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";

interface DivisionsOverviewProps {
  locale: Locale;
  eyebrow: string;
  headline: string;
  intro: string;
  standbyLabel: string;
  discoverLabel: string;
  photoTodoLabel: string;
  items: DivisionSummary[];
}

/**
 * NOT a four-card grid. An editorial row per division:
 * - Large serif name on the left
 * - Dense description + meta in the middle
 * - On desktop hover, a placeholder image preview docks into the right,
 *   and the active row lifts + the others dim. Mobile gets the image
 *   inline beneath the row on tap (ariadisclosure).
 *
 * The signature interaction of the homepage.
 */
export function DivisionsOverview({
  locale,
  eyebrow,
  headline,
  intro,
  standbyLabel,
  discoverLabel,
  photoTodoLabel,
  items,
}: DivisionsOverviewProps) {
  const [activeKey, setActiveKey] = useState<string | null>(items[0]?.key ?? null);
  const active = items.find((i) => i.key === activeKey) ?? items[0];

  return (
    <section id="divizije" className="relative py-24 md:py-32 bg-[color:var(--bg-base)]">
      <div className="container-editorial mb-14 md:mb-20">
        <div className="flex flex-col gap-4">
          <Eyebrow>{eyebrow}</Eyebrow>
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2
              className="md:col-span-7 max-w-[22ch] font-[var(--font-display)] text-balance leading-[1.08]"
              style={{ fontSize: "var(--fs-h2)" }}
            >
              {headline}
            </h2>
            <p className="md:col-span-5 max-w-[46ch] text-[0.95rem] leading-[1.7] text-[color:var(--ink-secondary)]">
              {intro}
            </p>
          </div>
        </div>
      </div>

      <div className="container-editorial grid gap-10 lg:grid-cols-12 lg:gap-14">
        <ul
          className="lg:col-span-8 divide-y divide-[color:var(--border-subtle)] border-y border-[color:var(--border-subtle)]"
          onMouseLeave={() => setActiveKey(items[0]?.key ?? null)}
        >
          {items.map((d, i) => (
            <li key={d.key}>
              <Link
                href={`/${locale}/${d.slug}`}
                onMouseEnter={() => setActiveKey(d.key)}
                onFocus={() => setActiveKey(d.key)}
                className={cn(
                  "group grid grid-cols-[3rem_1fr_auto] items-start gap-6 py-7 md:py-9",
                  "transition-[padding,background,color] duration-[var(--dur-med)] ease-[var(--ease-out)]",
                  activeKey && activeKey !== d.key ? "opacity-55" : "opacity-100",
                  "hover:pl-3",
                )}
              >
                <span className="font-[var(--font-mono)] text-[0.7rem] leading-[2.2] uppercase tracking-[0.16em] text-[color:var(--ink-muted)]">
                  0{i + 1}
                </span>

                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h3
                      className="font-[var(--font-display)] text-[2rem] md:text-[2.6rem] leading-[1.02] tracking-[-0.02em]"
                    >
                      {d.name}
                    </h3>
                    {d.status === "standby" && (
                      <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--accent-primary)]/40 px-2.5 py-[3px] font-[var(--font-mono)] text-[0.62rem] uppercase tracking-[0.16em] text-[color:var(--accent-primary)]">
                        <span className="h-[6px] w-[6px] rounded-full bg-[color:var(--accent-primary)]" aria-hidden="true" />
                        {standbyLabel}
                      </span>
                    )}
                  </div>
                  <p className="font-[var(--font-display)] italic text-[1.05rem] text-[color:var(--ink-secondary)] leading-[1.35]">
                    {d.tagline}
                  </p>
                  <p className="max-w-[58ch] text-[0.95rem] leading-[1.65] text-[color:var(--ink-secondary)]">
                    {d.description}
                  </p>

                  {/* Mobile: inline preview (desktop handles it in the right column).
                      No `transition-all` here — it would animate the image's
                      first paint and read as a glitch on scroll-into-view. */}
                  <div
                    aria-hidden={activeKey !== d.key}
                    className="lg:hidden mt-4 overflow-hidden rounded-sm border border-[color:var(--border-subtle)] bg-[color:var(--bg-elevated)]"
                  >
                    <DivisionPreview division={d} photoTodoLabel={photoTodoLabel} />
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden md:inline-flex mt-2 items-center gap-2 text-[0.82rem] font-[var(--font-mono)] uppercase tracking-[0.14em] text-[color:var(--ink-muted)] group-hover:text-[color:var(--accent-primary)]"
                >
                  {discoverLabel}
                  <svg width="12" height="10" viewBox="0 0 12 10" className="transition-transform duration-[var(--dur-med)] group-hover:translate-x-1">
                    <path d="M0 5h9M6 1l3 4-3 4" fill="none" stroke="currentColor" strokeWidth="1.25" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop-only image pane, tied to the hovered row.
            All four previews are mounted simultaneously and stacked
            absolutely — only the active one is opaque. This means every
            image is loaded eagerly on first paint of the section, so
            hovering between rows is an instant opacity crossfade rather
            than a fresh src-swap-and-reload (which read as a glitch). */}
        <aside className="hidden lg:block lg:col-span-4 relative">
          <div className="sticky top-28">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-[color:var(--border-subtle)] bg-[color:var(--bg-elevated)]">
              {items.map((d) => {
                const isActive = active?.key === d.key;
                return (
                  <div
                    key={d.key}
                    aria-hidden={!isActive}
                    className={cn(
                      "absolute inset-0 transition-opacity duration-[var(--dur-med)] ease-[var(--ease-out)]",
                      isActive ? "opacity-100" : "opacity-0",
                    )}
                  >
                    <DivisionPreview
                      division={d}
                      photoTodoLabel={photoTodoLabel}
                      tall
                      eager
                    />
                  </div>
                );
              })}
            </div>
            <p className="mt-4 font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.16em] text-[color:var(--ink-muted)]">
              {active ? active.imagePlaceholder.caption : ""}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

function DivisionPreview({
  division,
  photoTodoLabel,
  tall,
  eager,
}: {
  division: DivisionSummary;
  photoTodoLabel: string;
  tall?: boolean;
  /** When true, drop next/image's lazy default — used in the desktop right-rail
   *  where all four cards are mounted at once and we want the crossfade to be
   *  instant rather than waiting on a fresh fetch. */
  eager?: boolean;
}) {
  // When the client supplies a real image, render it. Otherwise fall back to
  // the gradient placeholder with a TODO(photo) marker so the gap is obvious.
  if (division.image) {
    return (
      <DivisionImageFrame
        image={division.image}
        tall={tall}
        eager={eager}
      />
    );
  }

  const warm = division.imagePlaceholder.tone === "warm";
  return (
    <div
      className={cn(
        "relative w-full grain-overlay",
        tall ? "h-full" : "aspect-[16/10]",
      )}
      style={{
        background: warm
          ? "linear-gradient(135deg, #e9dcc0 0%, #c9a961 100%)"
          : "linear-gradient(135deg, #1f2a36 0%, #0f1922 100%)",
      }}
      aria-label={`Placeholder: ${division.imagePlaceholder.caption}`}
    >
      {/* TODO(photo): replace with real photography (warehouse / fleet / wine bar / industrial zone) */}
      <div className={cn("absolute inset-0 flex flex-col justify-between p-6", warm ? "text-[color:var(--ink-primary)]" : "text-[color:var(--ink-on-inverse)]")}>
        <p className="font-[var(--font-mono)] text-[0.68rem] uppercase tracking-[0.2em] opacity-75">
          {photoTodoLabel}
        </p>
        <div>
          <p className="font-[var(--font-display)] text-[1.45rem] leading-[1.1]">
            {division.imagePlaceholder.caption}
          </p>
          <p className="mt-1 font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.18em] opacity-70">
            {division.name}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Wrapper that fades the image in on first decode. Without this, an image
 * goes from invisible (cream wrapper bg) to fully painted in a single frame —
 * which reads as a glitch when several images come in at slightly different
 * times. The callback ref handles cache hits where `onLoad` may not fire,
 * by checking `complete` synchronously when the img mounts.
 */
function DivisionImageFrame({
  image,
  tall,
  eager,
}: {
  image: NonNullable<DivisionSummary["image"]>;
  tall?: boolean;
  eager?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);

  const imgRefCallback = useCallback((node: HTMLImageElement | null) => {
    if (node && node.complete && node.naturalWidth > 0) {
      setLoaded(true);
    }
  }, []);

  return (
    <div
      className={cn(
        "relative w-full bg-[color:var(--bg-elevated)]",
        tall ? "h-full" : "aspect-[4/5] sm:aspect-[16/10]",
      )}
    >
      <Image
        ref={imgRefCallback}
        src={image.src}
        alt={image.alt}
        fill
        sizes="(max-width: 1024px) 100vw, 360px"
        className={cn(
          "object-cover transition-opacity duration-[420ms] ease-[var(--ease-out)]",
          loaded ? "opacity-100" : "opacity-0",
        )}
        style={{ objectPosition: image.objectPosition ?? "center top" }}
        loading={eager ? "eager" : "lazy"}
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}
