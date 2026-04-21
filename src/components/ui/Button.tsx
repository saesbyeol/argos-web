import { cn } from "@/lib/utils";
import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

const base =
  "group relative inline-flex items-center gap-2 font-[var(--font-sans)] font-medium " +
  "tracking-[0.04em] uppercase text-[0.78rem] whitespace-nowrap " +
  "transition-colors duration-[var(--dur-med)] ease-[var(--ease-out)] " +
  "disabled:opacity-50 disabled:pointer-events-none";

const sizes: Record<Size, string> = {
  md: "h-11 px-5",
  lg: "h-12 px-6 text-[0.82rem]",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-[color:var(--ink-primary)] text-[color:var(--ink-on-inverse)] " +
    "border border-[color:var(--ink-primary)] " +
    "hover:bg-[color:var(--accent-primary)] hover:border-[color:var(--accent-primary)]",
  secondary:
    "bg-transparent text-[color:var(--ink-primary)] " +
    "border border-[color:var(--ink-primary)]/60 " +
    "hover:border-[color:var(--ink-primary)] hover:bg-[color:var(--ink-primary)]/5",
  ghost:
    "bg-transparent border-b border-[color:var(--ink-primary)]/40 px-0 h-auto pb-1 " +
    "text-[color:var(--ink-primary)] " +
    "hover:border-[color:var(--accent-primary)] hover:text-[color:var(--accent-primary)]",
};

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="10"
      viewBox="0 0 14 10"
      className="translate-x-0 transition-transform duration-[var(--dur-med)] ease-[var(--ease-out)] group-hover:translate-x-1"
    >
      <path
        d="M0 5h12M8 1l4 4-4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: "button"; href?: undefined };

type ButtonAsAnchor = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as?: "a" | "link";
    href: string;
    external?: boolean;
  };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

/**
 * Three variants — primary (filled, inverts to red on hover), secondary
 * (outlined), and ghost (underlined inline link). Letterspaced uppercase
 * micro-caps give every CTA the same institutional stamp. An arrow is
 * baked in — it tracks on hover without any external animation library.
 */
export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className,
    children,
  } = props;

  const classes = cn(
    base,
    variant !== "ghost" && sizes[size],
    variants[variant],
    className,
  );

  if ("href" in props && props.href) {
    const {
      href,
      external,
      as: _as,
      variant: _v,
      size: _s,
      className: _c,
      children: _ch,
      ...rest
    } = props;
    void _as;
    void _v;
    void _s;
    void _c;
    void _ch;
    if (external) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
          {...rest}
        >
          {children}
          <Arrow />
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
        <Arrow />
      </Link>
    );
  }

  const {
    as: _as,
    variant: _v,
    size: _s,
    className: _c,
    children: _ch,
    ...rest
  } = props as ButtonAsButton;
  void _as;
  void _v;
  void _s;
  void _c;
  void _ch;
  return (
    <button className={classes} {...rest}>
      {children}
      <Arrow />
    </button>
  );
}
