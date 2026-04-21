import { Eyebrow } from "@/components/ui/Eyebrow";
import type { InvestmentAppetiteContent } from "@/content/types";

/**
 * Typographic list, not cards. Each priority is a full-width editorial row
 * with a large numeral, a serif title, and a supporting paragraph.
 */
export function InvestmentAppetite({ content }: { content: InvestmentAppetiteContent }) {
  return (
    <section id="investicije" className="py-24 md:py-32">
      <div className="container-editorial">
        <div className="mb-14 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <Eyebrow>{content.eyebrow}</Eyebrow>
            <h2
              className="max-w-[24ch] font-[var(--font-display)] text-balance leading-[1.08]"
              style={{ fontSize: "var(--fs-h2)" }}
            >
              {content.headline}
            </h2>
          </div>
          <p className="max-w-[40ch] text-[0.95rem] leading-[1.7] text-[color:var(--ink-secondary)]">
            {content.intro}
          </p>
        </div>

        <ol className="border-t border-[color:var(--ink-primary)]">
          {content.priorities.map((p, i) => (
            <li
              key={p.key}
              className="grid grid-cols-[auto_1fr] gap-6 border-b border-[color:var(--border-subtle)] py-8 md:grid-cols-[auto_1fr_2fr] md:gap-12 md:py-10"
            >
              <span className="font-[var(--font-mono)] text-[0.72rem] leading-[2.4] uppercase tracking-[0.2em] text-[color:var(--accent-primary)]">
                / 0{i + 1}
              </span>
              <h3
                className="font-[var(--font-display)] font-normal leading-[1.1] tracking-[-0.015em]"
                style={{ fontSize: "clamp(1.4rem, 1.1rem + 0.8vw, 1.85rem)" }}
              >
                {p.title}
              </h3>
              <p className="col-span-2 md:col-span-1 text-[0.98rem] leading-[1.7] text-[color:var(--ink-secondary)] md:max-w-[54ch]">
                {p.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
