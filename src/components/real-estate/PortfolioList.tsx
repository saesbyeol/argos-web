import { Eyebrow } from "@/components/ui/Eyebrow";
import type { PropertyType, TenantPortfolioEntry } from "@/content/types";

const TYPE_LABEL: Record<PropertyType, string> = {
  retail: "Poslovni lokal",
  office: "Kancelarija",
  apartment: "Poslovni apartman",
  industrial: "Industrijsko zemljište",
  parking: "Garažno parking mesto",
  equipment: "Oprema",
  vehicle: "Vozilo",
};

/**
 * The prestige play. Full-width editorial list — each property is a row
 * of eyebrow meta / tenant (large serif) / address / size. Dignified,
 * measured, and free of card-grid fatigue.
 */
export function PortfolioList({
  eyebrow,
  headline,
  intro,
  entries,
}: {
  eyebrow: string;
  headline: string;
  intro: string;
  entries: TenantPortfolioEntry[];
}) {
  return (
    <section id="portfolio" className="py-24 md:py-32 bg-[color:var(--bg-base)]">
      <div className="container-editorial">
        <div className="mb-14 grid gap-6 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-7 flex flex-col gap-4">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2
              className="max-w-[24ch] font-[var(--font-display)] text-balance leading-[1.08]"
              style={{ fontSize: "var(--fs-h2)" }}
            >
              {headline}
            </h2>
          </div>
          <p className="md:col-span-5 max-w-[48ch] text-[0.96rem] leading-[1.7] text-[color:var(--ink-secondary)]">
            {intro}
          </p>
        </div>

        <ol className="border-t border-[color:var(--ink-primary)]">
          {entries.map((e, i) => (
            <li
              key={e.key}
              className="grid grid-cols-1 md:grid-cols-[4rem_1.4fr_1fr_auto] items-baseline gap-3 md:gap-8 border-b border-[color:var(--border-subtle)] py-6 md:py-7"
            >
              <span className="font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.18em] text-[color:var(--ink-muted)]">
                {(i + 1).toString().padStart(2, "0")}
              </span>

              <div className="flex flex-col gap-1">
                <p className="font-[var(--font-display)] text-[1.4rem] md:text-[1.55rem] leading-[1.12] tracking-[-0.015em]">
                  {e.tenant}
                </p>
                {e.note && (
                  <p className="font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.14em] text-[color:var(--accent-primary)]">
                    {e.note}
                  </p>
                )}
              </div>

              <p className="text-[0.95rem] text-[color:var(--ink-secondary)] leading-[1.5]">
                {e.address}
              </p>

              <div className="flex flex-col items-start md:items-end gap-1">
                <p className="font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.14em] text-[color:var(--ink-muted)]">
                  {TYPE_LABEL[e.propertyType]}
                </p>
                {typeof e.sizeM2 === "number" && (
                  <p className="font-[var(--font-display)] text-[1.1rem] leading-none">
                    {e.sizeM2} m²
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
