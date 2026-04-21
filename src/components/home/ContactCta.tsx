import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MeanderMotif } from "@/components/ui/MeanderMotif";
import type { ContactCtaContent } from "@/content/types";

export function ContactCta({ content }: { content: ContactCtaContent }) {
  return (
    <section className="relative overflow-hidden bg-[color:var(--bg-inverse)] text-[color:var(--ink-on-inverse)] grain-overlay grain-overlay--inverse py-28 md:py-40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-6 text-[color:var(--accent-secondary)] opacity-[0.16]">
        <MeanderMotif repeats={30} className="h-full" />
      </div>

      <div className="container-editorial relative grid items-end gap-10 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-8 flex flex-col gap-6">
          <Eyebrow tone="inverse">{content.eyebrow}</Eyebrow>
          <h2
            className="max-w-[20ch] font-[var(--font-display)] font-normal leading-[1.02] tracking-[-0.02em] text-[color:var(--ink-on-inverse)]"
            style={{ fontSize: "var(--fs-display)" }}
          >
            {content.headline}
          </h2>
          <p className="max-w-[56ch] text-[1.05rem] leading-[1.65] text-[color:var(--ink-on-inverse)]/78">
            {content.body}
          </p>
        </div>
        <div className="md:col-span-4 md:justify-self-end">
          <Button href={content.cta.href} variant="primary" size="lg" className="!bg-[color:var(--accent-primary)] !text-[color:var(--ink-on-inverse)] !border-[color:var(--accent-primary)] hover:!bg-[color:var(--accent-primary-hover)]">
            {content.cta.label}
          </Button>
          <p className="mt-5 font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.16em] text-[color:var(--ink-on-inverse)]/55">
            office@argoshellas.rs · +381 11 8122 011
          </p>
        </div>
      </div>
    </section>
  );
}
