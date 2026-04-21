import { cn } from "@/lib/utils";
import { Eyebrow } from "./Eyebrow";

interface SectionHeaderProps {
  eyebrow?: string;
  headline: string;
  intro?: string;
  align?: "start" | "center";
  /** Optional kicker rendered to the right of the headline on wide viewports. */
  kicker?: React.ReactNode;
  tone?: "default" | "inverse";
  className?: string;
}

/**
 * Editorial section header — mono eyebrow → serif display headline → optional
 * prose intro in a restricted measure. Used at the top of almost every section.
 */
export function SectionHeader({
  eyebrow,
  headline,
  intro,
  align = "start",
  kicker,
  tone = "default",
  className,
}: SectionHeaderProps) {
  return (
    <header
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        tone === "inverse" && "text-[color:var(--ink-on-inverse)]",
        className,
      )}
    >
      {eyebrow && <Eyebrow tone={tone === "inverse" ? "inverse" : "default"}>{eyebrow}</Eyebrow>}
      <div
        className={cn(
          "flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10",
          align === "center" && "md:flex-col md:items-center",
        )}
      >
        <h2
          className={cn(
            "font-[var(--font-display)] text-balance",
            "max-w-[22ch]",
            "[font-size:var(--fs-h2)]",
            align === "center" && "max-w-[28ch] mx-auto",
          )}
        >
          {headline}
        </h2>
        {intro && (
          <p
            className={cn(
              "max-w-[48ch] text-[0.975rem] leading-[1.7]",
              tone === "inverse"
                ? "text-[color:var(--ink-on-inverse)]/80"
                : "text-[color:var(--ink-secondary)]",
              align === "center" && "mx-auto",
            )}
          >
            {intro}
          </p>
        )}
        {kicker && !intro && <div className="shrink-0">{kicker}</div>}
      </div>
    </header>
  );
}
