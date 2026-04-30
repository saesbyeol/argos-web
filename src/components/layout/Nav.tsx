"use client";

import { cn, type Locale, SUPPORTED_LOCALES } from "@/lib/utils";
import type { SharedContent } from "@/content/types";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Logo } from "./Logo";

/**
 * Sticky navigation bar with three visual states:
 *
 * - **Dark hero overlay** (homepage, at top): fully transparent with white
 *   type, for sitting on top of the bold full-bleed hero photograph.
 * - **At top, no hero**: warm translucent cream with backdrop blur (the
 *   default chrome on every other page).
 * - **Scrolled**: solid cream + hairline border + scroll-progress rail.
 *
 * Mobile gets a full-screen staggered overlay menu. Language toggle swaps
 * the leading `/sr` ↔ `/en` segment of the path so the user lands on the
 * same page in the other locale.
 */
export function Nav({ locale, shared }: { locale: Locale; shared: SharedContent }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  // Homepage is the only route with the dark full-bleed hero, so it's the
  // only one that lets the nav go transparent at the top of the page.
  const isHomepage = pathname === `/${locale}` || pathname === `/${locale}/`;
  const overlay = isHomepage && !scrolled && !menuOpen;

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        const h = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(h > 0 ? Math.min(1, Math.max(0, y / h)) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  const otherLocale: Locale = locale === "sr" ? "en" : "sr";
  const switchHref = useMemo(
    () => swapLocaleInPath(pathname ?? `/${locale}`, otherLocale),
    [pathname, locale, otherLocale],
  );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-[var(--dur-med)] ease-[var(--ease-out)]",
        overlay
          ? "bg-transparent"
          : scrolled
            ? "bg-[color:var(--bg-base)]/92 backdrop-blur-md"
            : "bg-[color:var(--bg-base)]/40 backdrop-blur-sm",
      )}
    >
      <div
        className={cn(
          "container-editorial flex h-16 items-center justify-between gap-6 md:h-[72px]",
          scrolled
            ? "border-b border-[color:var(--border-subtle)]"
            : "border-b border-transparent",
        )}
      >
        <Logo href={`/${locale}`} tone={overlay ? "inverse" : "default"} />

        <nav
          aria-label={shared.ui.nav.primaryAriaLabel}
          className="hidden lg:flex items-center gap-7"
        >
          {shared.nav.primary.map((link) => {
            const active = pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-[0.82rem] uppercase tracking-[0.12em] font-[var(--font-sans)] font-medium",
                  "py-2 transition-colors duration-[var(--dur-fast)]",
                  active
                    ? "text-[color:var(--accent-primary)]"
                    : overlay
                      ? "text-[color:var(--ink-on-inverse)]/85 hover:text-[color:var(--ink-on-inverse)]"
                      : "text-[color:var(--ink-primary)] hover:text-[color:var(--accent-primary)]",
                )}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[color:var(--accent-primary)]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <div
            className="hidden sm:flex items-center gap-2 text-[0.72rem] font-[var(--font-mono)] uppercase tracking-[0.16em]"
            role="group"
            aria-label={shared.ui.nav.languageGroupAriaLabel}
          >
            {SUPPORTED_LOCALES.map((l, i) => {
              const active = l === locale;
              const label = shared.nav.localeToggle[l];
              return (
                <span key={l} className="contents">
                  {i > 0 && (
                    <span
                      className={cn(
                        overlay
                          ? "text-[color:var(--ink-on-inverse)]/40"
                          : "text-[color:var(--ink-muted)]",
                      )}
                    >
                      /
                    </span>
                  )}
                  {active ? (
                    <span
                      className={cn(
                        overlay
                          ? "text-[color:var(--ink-on-inverse)]"
                          : "text-[color:var(--ink-primary)]",
                      )}
                      aria-current="true"
                    >
                      {label}
                    </span>
                  ) : (
                    <Link
                      href={swapLocaleInPath(pathname ?? `/${locale}`, l)}
                      className={cn(
                        overlay
                          ? "text-[color:var(--ink-on-inverse)]/55 hover:text-[color:var(--ink-on-inverse)]"
                          : "text-[color:var(--ink-muted)] hover:text-[color:var(--ink-primary)]",
                      )}
                      hrefLang={l}
                    >
                      {label}
                    </Link>
                  )}
                </span>
              );
            })}
          </div>

          <button
            type="button"
            className={cn(
              "lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm",
              overlay
                ? "text-[color:var(--ink-on-inverse)] hover:bg-[color:var(--ink-on-inverse)]/10"
                : "text-[color:var(--ink-primary)] hover:bg-[color:var(--ink-primary)]/5",
            )}
            aria-label={menuOpen ? shared.ui.nav.burgerCloseLabel : shared.ui.nav.burgerOpenLabel}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">{shared.ui.nav.menuSrLabel}</span>
            <BurgerIcon open={menuOpen} />
          </button>
        </div>
      </div>

      {/* Scroll progress rail */}
      <div
        aria-hidden="true"
        className={cn(
          "h-[2px] w-full origin-left bg-[color:var(--accent-primary)] transition-opacity duration-[var(--dur-med)]",
          scrolled ? "opacity-100" : "opacity-0",
        )}
        style={{ transform: `scaleX(${progress})` }}
      />

      {/* Mobile overlay */}
      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        pathname={pathname ?? ""}
        shared={shared}
        switchHref={switchHref}
        otherLocaleLabel={shared.nav.localeToggle[otherLocale]}
      />
    </header>
  );
}

function swapLocaleInPath(pathname: string, target: Locale): string {
  const parts = pathname.split("/");
  if (parts.length >= 2 && SUPPORTED_LOCALES.includes(parts[1] as Locale)) {
    parts[1] = target;
    return parts.join("/") || `/${target}`;
  }
  return `/${target}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}

function BurgerIcon({ open }: { open: boolean }) {
  return (
    <svg width="22" height="14" viewBox="0 0 22 14" aria-hidden="true">
      <line
        x1="0"
        x2="22"
        y1={open ? 7 : 1}
        y2={open ? 7 : 1}
        stroke="currentColor"
        strokeWidth="1.4"
        style={{
          transformOrigin: "11px 7px",
          transform: open ? "rotate(45deg)" : "none",
          transition: "transform var(--dur-med) var(--ease-out)",
        }}
      />
      <line
        x1="0"
        x2="22"
        y1="7"
        y2="7"
        stroke="currentColor"
        strokeWidth="1.4"
        style={{
          opacity: open ? 0 : 1,
          transition: "opacity var(--dur-fast) var(--ease-out)",
        }}
      />
      <line
        x1="0"
        x2="22"
        y1={open ? 7 : 13}
        y2={open ? 7 : 13}
        stroke="currentColor"
        strokeWidth="1.4"
        style={{
          transformOrigin: "11px 7px",
          transform: open ? "rotate(-45deg)" : "none",
          transition: "transform var(--dur-med) var(--ease-out)",
        }}
      />
    </svg>
  );
}

function MobileMenu({
  open,
  onClose,
  pathname,
  shared,
  switchHref,
  otherLocaleLabel,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
  shared: SharedContent;
  switchHref: string;
  otherLocaleLabel: string;
}) {
  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={shared.ui.nav.mobileMenuAriaLabel}
      className={cn(
        "lg:hidden fixed inset-0 top-0 z-40 bg-[color:var(--bg-base)]",
        "transition-opacity duration-[var(--dur-med)] ease-[var(--ease-out)]",
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
      )}
    >
      <div className="h-16 md:h-[72px]" />
      <nav
        className="container-editorial flex flex-col gap-1 pt-6 pb-10"
        aria-label={shared.ui.nav.mobileNavAriaLabel}
      >
        {shared.nav.primary.map((link, i) => {
          const active = pathname?.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={cn(
                "group flex items-baseline justify-between border-b border-[color:var(--border-subtle)] py-5",
                "font-[var(--font-display)] text-[2rem] leading-[1.1]",
                active ? "text-[color:var(--accent-primary)]" : "text-[color:var(--ink-primary)]",
                "transition-[opacity,transform] duration-[var(--dur-med)]",
                open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2",
              )}
              style={{ transitionDelay: open ? `${60 + i * 40}ms` : "0ms" }}
            >
              <span>{link.label}</span>
              <span className="font-[var(--font-mono)] text-[0.7rem] tracking-[0.16em] text-[color:var(--ink-muted)] group-hover:text-[color:var(--accent-primary)]">
                0{i + 1}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="container-editorial pb-10 text-[0.82rem] text-[color:var(--ink-secondary)]">
        <p className="mb-1 font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.14em] text-[color:var(--ink-muted)]">
          {shared.ui.nav.mobileContactLabel}
        </p>
        <a className="block py-1 hover:text-[color:var(--accent-primary)]" href={`mailto:${shared.company.contacts.emailGeneral}`}>
          {shared.company.contacts.emailGeneral}
        </a>
        {shared.company.contacts.phones.map((p) => (
          <a
            key={p}
            className="block py-1 hover:text-[color:var(--accent-primary)]"
            href={`tel:${p.replace(/\s+/g, "")}`}
          >
            {p}
          </a>
        ))}

        {/* Mobile language toggle — only visible on small screens; the desktop toggle is in the header. */}
        <Link
          href={switchHref}
          onClick={onClose}
          className="mt-6 inline-block font-[var(--font-mono)] text-[0.72rem] uppercase tracking-[0.18em] text-[color:var(--ink-muted)] hover:text-[color:var(--accent-primary)] sm:hidden"
        >
          → {otherLocaleLabel}
        </Link>
      </div>
    </div>
  );
}
