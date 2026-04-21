import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface EyebrowProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "default" | "inverse" | "accent";
}

/**
 * Small-caps monospace stamp with a short leading rule. Marks sections
 * throughout the site — the institutional equivalent of a chapter heading.
 */
export function Eyebrow({ tone = "default", className, children, ...rest }: EyebrowProps) {
  return (
    <span
      className={cn(
        "eyebrow",
        tone === "inverse" && "text-[color:var(--ink-on-inverse)]",
        tone === "accent" && "text-[color:var(--accent-primary)]",
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
