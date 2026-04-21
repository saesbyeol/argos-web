import { cn } from "@/lib/utils";

interface MeanderMotifProps {
  className?: string;
  /** Hex/CSS color — defaults to currentColor, letting parents tint it. */
  color?: string;
  /** How many repeats. Defaults to 12. */
  repeats?: number;
}

/**
 * Greek meander / key pattern — extremely subtle decoration, used at
 * ~4-5% opacity as a background hint in the hero and elsewhere. Stays in
 * SVG so it scales without blur.
 */
export function MeanderMotif({ className, color = "currentColor", repeats = 12 }: MeanderMotifProps) {
  const unit = 32;
  const width = unit * repeats;
  return (
    <svg
      aria-hidden="true"
      className={cn("block h-[32px] w-full", className)}
      viewBox={`0 0 ${width} ${unit}`}
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id="meander-unit" width={unit} height={unit} patternUnits="userSpaceOnUse">
          {/* one meander module — a nested square Greek key */}
          <path
            d="M0 28 H6 V10 H22 V22 H14 V16 H28 V28 H32"
            fill="none"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </pattern>
      </defs>
      <rect width={width} height={unit} fill="url(#meander-unit)" />
    </svg>
  );
}
