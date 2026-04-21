import { Eyebrow } from "@/components/ui/Eyebrow";
import { MeanderMotif } from "@/components/ui/MeanderMotif";
import type { OriginStoryContent } from "@/content/types";

/**
 * Asymmetric editorial block — left column is a large italic pull quote
 * with the name's etymology; right column is prose + the Greek Embassy
 * membership callout. A thin meander motif anchors the top.
 */
export function OriginStory({ content }: { content: OriginStoryContent }) {
  return (
    <section id="o-nama" className="relative overflow-hidden py-24 md:py-36 bg-[color:var(--bg-elevated)] border-y border-[color:var(--border-subtle)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-6 text-[color:var(--accent-primary)] opacity-[0.09]">
        <MeanderMotif repeats={30} className="h-full" />
      </div>

      <div className="container-editorial grid gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-7 flex flex-col gap-6">
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <blockquote
            className="font-[var(--font-display)] italic text-balance leading-[1.18] text-[color:var(--ink-primary)]"
            style={{ fontSize: "clamp(1.75rem, 1.25rem + 2.2vw, 3rem)" }}
          >
            <span className="pr-1 text-[color:var(--accent-primary)]" aria-hidden="true">
              “
            </span>
            {content.pullQuote.text}
          </blockquote>
          <cite className="not-italic font-[var(--font-mono)] text-[0.72rem] uppercase tracking-[0.18em] text-[color:var(--ink-muted)]">
            — {content.pullQuote.attribution}
          </cite>
        </div>

        <div className="md:col-span-5 flex flex-col gap-5 md:pl-6 md:border-l md:border-[color:var(--border-subtle)] md:pt-2">
          {content.body.map((p, i) => (
            <p key={i} className="text-[1rem] leading-[1.75] text-[color:var(--ink-secondary)]">
              {p}
            </p>
          ))}

          <div className="mt-6 rounded-sm border border-[color:var(--accent-primary)]/25 bg-[color:var(--accent-primary)]/[0.04] p-5">
            <p className="font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.18em] text-[color:var(--accent-primary)]">
              Članstvo
            </p>
            <p className="mt-2 text-[0.95rem] leading-[1.6] text-[color:var(--ink-primary)]">
              {content.membership}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
