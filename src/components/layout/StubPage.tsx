import { NavOffset } from "@/components/layout/NavOffset";
import { PageHero } from "@/components/real-estate/PageHero";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { StubPageContent } from "@/content/types";

/**
 * Shared stub layout for division / contact pages that haven't been fully
 * built yet. Keeps the global chrome consistent and the nav clickable.
 */
export function StubPage({ stub }: { stub: StubPageContent }) {
  return (
    <>
      <NavOffset />
      <PageHero hero={stub.hero} />
      <section className="py-24 md:py-32">
        <div className="container-editorial max-w-[720px]">
          <Eyebrow>{stub.placeholder.heading}</Eyebrow>
          <p className="mt-6 text-[1.05rem] leading-[1.75] text-[color:var(--ink-secondary)]">
            {stub.placeholder.body}
          </p>
          <p className="mt-8 font-[var(--font-mono)] text-[0.72rem] uppercase tracking-[0.18em] text-[color:var(--ink-muted)]">
            {stub.footerNote}
          </p>
        </div>
      </section>
    </>
  );
}
