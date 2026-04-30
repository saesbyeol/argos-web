import { cn } from "@/lib/utils";
import Link from "next/link";

/**
 * Wordmark — no iconography. The name is the logo. Small superscript
 * chi-rho style "Ε" is a subtle Greek heritage cue without being heavy.
 * Keeps the logo accessible as real text for a11y + SEO.
 */
export function Logo({
  className,
  tone = "default",
  href = "/sr",
}: {
  className?: string;
  tone?: "default" | "inverse";
  href?: string;
}) {
  return (
    <Link
      href={href}
      aria-label="Argos Emporio Group"
      className={cn(
        "inline-flex items-baseline gap-[0.2em] font-[var(--font-display)] text-[1.15rem] font-medium leading-none tracking-[-0.01em]",
        "transition-colors duration-[var(--dur-med)] ease-[var(--ease-out)]",
        tone === "inverse" ? "text-[color:var(--ink-on-inverse)]" : "text-[color:var(--ink-primary)]",
        "hover:text-[color:var(--accent-primary)]",
        className,
      )}
    >
      <span>Argos</span>
      <span className="text-[0.82rem] font-[var(--font-mono)] uppercase tracking-[0.18em] text-[color:var(--accent-primary)]">
        Ε
      </span>
      <span className="font-[var(--font-display)] italic text-[0.95em] text-[color:var(--ink-secondary)]">
        Emporio
      </span>
    </Link>
  );
}
