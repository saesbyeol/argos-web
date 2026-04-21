import { Eyebrow } from "@/components/ui/Eyebrow";
import type { PlannedDevelopment } from "@/content/types";

export function PlannedDevelopments({
  eyebrow,
  headline,
  items,
}: {
  eyebrow: string;
  headline: string;
  items: PlannedDevelopment[];
}) {
  return (
    <section className="py-24 md:py-32">
      <div className="container-editorial">
        <div className="mb-12 flex flex-col gap-4">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2
            className="max-w-[22ch] font-[var(--font-display)] leading-[1.08]"
            style={{ fontSize: "var(--fs-h2)" }}
          >
            {headline}
          </h2>
        </div>

        <ol className="grid gap-10 md:grid-cols-2 md:gap-12">
          {items.map((p) => (
            <li
              key={p.key}
              className="group flex flex-col gap-5 border-t border-[color:var(--ink-primary)] pt-8"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-[var(--font-mono)] text-[0.72rem] uppercase tracking-[0.16em] text-[color:var(--accent-primary)]">
                  {p.status}
                </span>
                <span className="font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.16em] text-[color:var(--ink-muted)]">
                  {p.location}
                </span>
              </div>
              <h3
                className="font-[var(--font-display)] leading-[1.08] tracking-[-0.015em]"
                style={{ fontSize: "clamp(1.5rem, 1.2rem + 1vw, 2rem)" }}
              >
                {p.title}
              </h3>
              <p className="text-[0.98rem] leading-[1.7] text-[color:var(--ink-secondary)]">
                {p.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
