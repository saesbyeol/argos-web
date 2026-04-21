import Image from "next/image";
import type { Brand } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Infinite-scrolling distributor roster. Pure CSS keyframe animation for
 * performance and prefers-reduced-motion support. Logos are desaturated by
 * default and restore on hover. The track is duplicated so the translateX
 * from 0 → -50% creates a seamless loop.
 */
export function BrandMarquee({
  label,
  brands,
}: {
  label: string;
  brands: Brand[];
}) {
  return (
    <section aria-label={label} className="border-b border-[color:var(--border-subtle)] py-14 md:py-16 bg-[color:var(--bg-base)]">
      <div className="container-editorial mb-8 flex items-end justify-between gap-6">
        <p className="font-[var(--font-mono)] text-[0.72rem] uppercase tracking-[0.18em] text-[color:var(--ink-muted)]">
          — {label}
        </p>
        <p className="text-right text-[0.82rem] text-[color:var(--ink-secondary)] max-w-[40ch]">
          Preko 25 godina neprekidne saradnje sa vodećim brendovima pića, FMCG i kozmetike.
        </p>
      </div>

      <div
        className="marquee relative overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
        }}
      >
        <div className="marquee-track gap-14 md:gap-20">
          {[...brands, ...brands].map((b, i) => (
            <BrandTile key={`${b.key}-${i}`} brand={b} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandTile({ brand }: { brand: Brand }) {
  return (
    <div
      title={brand.name}
      className={cn(
        "flex items-center justify-center shrink-0",
        "h-16 md:h-20 w-[140px] md:w-[160px]",
        "opacity-75 grayscale transition-all duration-[var(--dur-med)] ease-[var(--ease-out)]",
        "hover:opacity-100 hover:grayscale-0",
      )}
    >
      <Image
        src={brand.logoUrl}
        alt={brand.name}
        width={brand.width}
        height={brand.height}
        className="max-h-full w-auto object-contain mix-blend-multiply"
        sizes="(max-width: 768px) 140px, 160px"
        unoptimized={false}
      />
    </div>
  );
}
