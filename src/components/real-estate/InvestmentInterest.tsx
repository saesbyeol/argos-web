import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { RealEstateContent } from "@/content/types";

export function InvestmentInterest({
  content,
}: {
  content: RealEstateContent["investmentInterest"];
}) {
  return (
    <section id="investicije" className="border-t border-[color:var(--border-subtle)] py-24 md:py-32 bg-[color:var(--bg-base)]">
      <div className="container-editorial grid gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-6 flex flex-col gap-5">
          <Eyebrow tone="accent">{content.eyebrow}</Eyebrow>
          <h2
            className="max-w-[22ch] font-[var(--font-display)] text-balance leading-[1.04]"
            style={{ fontSize: "clamp(2rem, 1.3rem + 2.6vw, 3.2rem)" }}
          >
            {content.headline}
          </h2>
          <p className="max-w-[52ch] text-[1rem] leading-[1.7] text-[color:var(--ink-secondary)]">
            {content.body}
          </p>
          <div className="mt-3">
            <Button href={content.cta.href} variant="primary" size="lg">
              {content.cta.label}
            </Button>
          </div>
        </div>

        <ul className="md:col-span-6 flex flex-col divide-y divide-[color:var(--border-subtle)] border-y border-[color:var(--ink-primary)]">
          {content.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-5 py-5">
              <span className="font-[var(--font-mono)] text-[0.72rem] uppercase tracking-[0.16em] text-[color:var(--accent-primary)] leading-[1.6]">
                / 0{i + 1}
              </span>
              <p className="text-[0.98rem] leading-[1.65] text-[color:var(--ink-primary)]">
                {b}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
