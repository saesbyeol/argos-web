import type { TrustBarContent } from "@/content/types";

export function TrustBar({ data, ariaLabel }: { data: TrustBarContent; ariaLabel: string }) {
  return (
    <section
      aria-label={ariaLabel}
      className="border-y border-[color:var(--border-subtle)] bg-[color:var(--bg-elevated)]"
    >
      <div className="container-editorial">
        <ul className="flex flex-col divide-y divide-[color:var(--border-subtle)] md:flex-row md:divide-y-0 md:divide-x">
          {data.items.map((item, i) => (
            <li
              key={i}
              className="flex-1 px-0 py-5 md:px-8 md:py-6 first:md:pl-0 last:md:pr-0"
            >
              <p className="font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.16em] text-[color:var(--ink-muted)]">
                0{i + 1}
              </p>
              <p className="mt-2 text-[0.95rem] leading-[1.5] text-[color:var(--ink-primary)]">
                {item.label}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
