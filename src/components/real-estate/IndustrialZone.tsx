import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { IndustrialZoneContent } from "@/content/types";

const fmt = (n: number) => n.toLocaleString("sr-RS");

/**
 * Lazarevac industrial zone — the headline investment opportunity.
 * Highlights the ~24.000 m² total and the 150 m frontage on Ibarska
 * magistrala, plus infrastructure bullets. A placeholder map block
 * sits on the right as a TODO anchor.
 */
export function IndustrialZone({ content }: { content: IndustrialZoneContent }) {
  return (
    <section className="relative bg-[color:var(--bg-inverse)] text-[color:var(--ink-on-inverse)] grain-overlay grain-overlay--inverse py-24 md:py-32">
      <div className="container-editorial grid gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-7 flex flex-col gap-6">
          <Eyebrow tone="inverse">{content.eyebrow}</Eyebrow>
          <h2
            className="max-w-[22ch] font-[var(--font-display)] text-balance leading-[1.04] text-[color:var(--ink-on-inverse)]"
            style={{ fontSize: "clamp(2rem, 1.3rem + 2.8vw, 3.25rem)" }}
          >
            {content.headline}
          </h2>
          <p className="max-w-[58ch] text-[1rem] leading-[1.7] text-[color:var(--ink-on-inverse)]/78">
            {content.intro}
          </p>

          <dl className="mt-6 grid grid-cols-1 divide-y divide-[color:var(--ink-on-inverse)]/15 border-y border-[color:var(--ink-on-inverse)]/20">
            {content.plots.map((p) => (
              <div key={p.key} className="flex items-baseline justify-between gap-6 py-4">
                <div>
                  <dt className="font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.18em] text-[color:var(--ink-on-inverse)]/55">
                    {p.label}
                  </dt>
                  {p.note && (
                    <p className="mt-1 text-[0.85rem] text-[color:var(--ink-on-inverse)]/70">
                      {p.note}
                    </p>
                  )}
                </div>
                <dd className="font-[var(--font-display)] text-[1.5rem] leading-none tabular-nums">
                  {fmt(p.sizeM2)}{" "}
                  <span className="text-[0.65em] text-[color:var(--ink-on-inverse)]/60">m²</span>
                </dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-6 py-4">
              <dt className="font-[var(--font-mono)] text-[0.74rem] uppercase tracking-[0.18em] text-[color:var(--accent-secondary)]">
                Ukupno / na potvrdu
              </dt>
              <dd
                className="font-[var(--font-display)] leading-none text-[color:var(--accent-secondary)] tabular-nums"
                style={{ fontSize: "clamp(1.8rem, 1.2rem + 2vw, 2.5rem)" }}
              >
                ~{fmt(content.totalSizeM2)}{" "}
                <span className="text-[0.55em] opacity-80">m²</span>
              </dd>
            </div>
          </dl>

          <div className="mt-2 flex flex-wrap items-center gap-4">
            {content.ctas.map((c) => (
              <Button
                key={c.href}
                href={c.href}
                size="lg"
                className="!bg-[color:var(--accent-secondary)] !text-[color:var(--bg-inverse)] !border-[color:var(--accent-secondary)] hover:!bg-[color:var(--ink-on-inverse)] hover:!text-[color:var(--bg-inverse)] hover:!border-[color:var(--ink-on-inverse)]"
              >
                {c.label}
              </Button>
            ))}
          </div>
        </div>

        <aside className="md:col-span-5 flex flex-col gap-5">
          <div className="relative aspect-[5/4] overflow-hidden rounded-sm border border-[color:var(--ink-on-inverse)]/15">
            {/* TODO(photo): ovde ide satelitska slika / karta industrijske zone sa označenih ~24.000 m². */}
            <div
              aria-label="Mapa industrijske zone — u pripremi"
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 30% 30%, rgba(201,169,97,0.35), transparent 55%), linear-gradient(135deg, #141e2a 0%, #0f1922 80%)",
              }}
            />
            {/* Grid + frontage annotation */}
            <svg
              aria-hidden="true"
              className="absolute inset-0 h-full w-full text-[color:var(--ink-on-inverse)]/22"
              viewBox="0 0 500 400"
              preserveAspectRatio="none"
            >
              <defs>
                <pattern id="re-grid" width="25" height="25" patternUnits="userSpaceOnUse">
                  <path d="M25 0H0V25" fill="none" stroke="currentColor" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="500" height="400" fill="url(#re-grid)" />
              <rect
                x="60"
                y="90"
                width="380"
                height="220"
                fill="rgba(201,169,97,0.14)"
                stroke="rgba(201,169,97,0.7)"
                strokeWidth="1.4"
              />
              <line x1="60" y1="330" x2="440" y2="330" stroke="rgba(201,169,97,1)" strokeWidth="2" />
              <text
                x="250"
                y="355"
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize="12"
                fill="#c9a961"
                letterSpacing="2"
              >
                150 M · IBARSKA MAGISTRALA
              </text>
            </svg>
            <p className="absolute left-4 top-4 font-[var(--font-mono)] text-[0.68rem] uppercase tracking-[0.2em] text-[color:var(--ink-on-inverse)]/65">
              TODO · mapa
            </p>
          </div>

          <ul className="flex flex-col gap-3">
            {content.infrastructure.map((row) => (
              <li
                key={row}
                className="flex items-center gap-3 text-[0.95rem] text-[color:var(--ink-on-inverse)]/82"
              >
                <span
                  aria-hidden="true"
                  className="h-[1px] w-5 bg-[color:var(--accent-secondary)]"
                />
                {row}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
