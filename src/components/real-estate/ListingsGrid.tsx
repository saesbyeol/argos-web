"use client";

import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Listing, ListingStatus, PropertyType } from "@/content/types";
import { cn } from "@/lib/utils";
import { useMemo, useState } from "react";

const TYPE_LABEL: Record<PropertyType, string> = {
  retail: "Poslovni lokal",
  office: "Kancelarija",
  apartment: "Poslovni apartman",
  industrial: "Industrijsko zemljište",
  parking: "Parking mesto",
  equipment: "Oprema",
  vehicle: "Vozilo",
};

const STATUS_LABEL: Record<ListingStatus, string> = {
  "for-rent": "Za zakup",
  "for-sale": "Za prodaju",
  leased: "Izdato",
};

type TypeFilter = PropertyType | "all";
type StatusFilter = ListingStatus | "all";

export function ListingsGrid({
  eyebrow,
  headline,
  intro,
  items,
}: {
  eyebrow: string;
  headline: string;
  intro: string;
  items: Listing[];
}) {
  const [type, setType] = useState<TypeFilter>("all");
  const [status, setStatus] = useState<StatusFilter>("all");

  const availableTypes = useMemo<TypeFilter[]>(() => {
    const set = new Set<PropertyType>();
    for (const l of items) set.add(l.type);
    return ["all", ...Array.from(set)];
  }, [items]);

  const availableStatuses = useMemo<StatusFilter[]>(() => {
    const set = new Set<ListingStatus>();
    for (const l of items) set.add(l.status);
    return ["all", ...Array.from(set)];
  }, [items]);

  const filtered = useMemo(
    () =>
      items.filter(
        (l) =>
          (type === "all" || l.type === type) &&
          (status === "all" || l.status === status),
      ),
    [items, type, status],
  );

  return (
    <section
      id="ponude"
      className="py-24 md:py-32 border-t border-[color:var(--border-subtle)] bg-[color:var(--bg-elevated)]"
    >
      <div className="container-editorial">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2
              className="max-w-[22ch] font-[var(--font-display)] leading-[1.08]"
              style={{ fontSize: "var(--fs-h2)" }}
            >
              {headline}
            </h2>
          </div>
          <p className="max-w-[42ch] text-[0.95rem] leading-[1.65] text-[color:var(--ink-secondary)]">
            {intro}
          </p>
        </div>

        {/* Filters */}
        <div
          role="toolbar"
          aria-label="Filteri ponuda"
          className="mb-10 flex flex-wrap items-center gap-x-10 gap-y-4 border-y border-[color:var(--border-subtle)] py-4"
        >
          <FilterRow
            label="Tip"
            value={type}
            onChange={setType}
            options={availableTypes.map((t) => ({
              value: t,
              label: t === "all" ? "Sve" : TYPE_LABEL[t],
            }))}
          />
          <FilterRow
            label="Status"
            value={status}
            onChange={setStatus}
            options={availableStatuses.map((s) => ({
              value: s,
              label: s === "all" ? "Sve" : STATUS_LABEL[s],
            }))}
          />
          <p
            className="ml-auto font-[var(--font-mono)] text-[0.72rem] uppercase tracking-[0.14em] text-[color:var(--ink-muted)]"
            aria-live="polite"
          >
            {filtered.length} od {items.length} jedinica
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="border border-dashed border-[color:var(--border-subtle)] p-10 text-center text-[color:var(--ink-secondary)]">
            Nema ponuda koje odgovaraju trenutnom filteru.{" "}
            <button
              type="button"
              className="underline underline-offset-4 hover:text-[color:var(--accent-primary)]"
              onClick={() => {
                setType("all");
                setStatus("all");
              }}
            >
              Resetuj filtere
            </button>
            .
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((l) => (
              <ListingCard key={l.key} listing={l} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function FilterRow<V extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: V;
  onChange: (v: V) => void;
  options: { value: V; label: string }[];
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.18em] text-[color:var(--ink-muted)]">
        {label}
      </span>
      <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-1">
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(opt.value)}
              className={cn(
                "rounded-full border px-3 py-1 text-[0.78rem] transition-colors duration-[var(--dur-fast)]",
                active
                  ? "border-[color:var(--ink-primary)] bg-[color:var(--ink-primary)] text-[color:var(--ink-on-inverse)]"
                  : "border-[color:var(--border-subtle)] text-[color:var(--ink-secondary)] hover:border-[color:var(--ink-primary)]/40 hover:text-[color:var(--ink-primary)]",
              )}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ListingCard({ listing }: { listing: Listing }) {
  return (
    <li className="group flex flex-col overflow-hidden border border-[color:var(--border-subtle)] bg-[color:var(--bg-base)] transition-colors duration-[var(--dur-med)] hover:border-[color:var(--ink-primary)]/50">
      <div
        className="relative aspect-[4/3] w-full grain-overlay"
        style={{
          background:
            listing.type === "industrial"
              ? "linear-gradient(135deg, #1f2a36 0%, #0f1922 100%)"
              : listing.type === "apartment"
                ? "linear-gradient(135deg, #e9dcc0 0%, #c9a961 100%)"
                : "linear-gradient(135deg, #d8c9a4 0%, #8b1a1a 160%)",
        }}
      >
        {/* TODO(photo): prava fotografija za svaku jedinicu */}
        <div
          className={cn(
            "absolute inset-0 flex flex-col justify-between p-5",
            listing.type === "industrial"
              ? "text-[color:var(--ink-on-inverse)]"
              : "text-[color:var(--ink-primary)]",
          )}
        >
          <div className="flex items-center justify-between">
            <span className="font-[var(--font-mono)] text-[0.65rem] uppercase tracking-[0.18em] opacity-75">
              TODO · fotografija
            </span>
            <StatusTag status={listing.status} />
          </div>
          <p className="font-[var(--font-display)] text-[1.1rem] leading-[1.15] max-w-[24ch]">
            {listing.imagePlaceholder}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-3">
          <span className="font-[var(--font-mono)] text-[0.66rem] uppercase tracking-[0.16em] text-[color:var(--ink-muted)]">
            {TYPE_LABEL[listing.type]}
          </span>
          <span className="h-1 w-1 rounded-full bg-[color:var(--ink-muted)]" />
          <span className="font-[var(--font-mono)] text-[0.66rem] uppercase tracking-[0.16em] text-[color:var(--ink-muted)]">
            {listing.location}
          </span>
        </div>
        <h3 className="font-[var(--font-display)] text-[1.15rem] leading-[1.2] tracking-[-0.01em]">
          {listing.title}
        </h3>
        <p className="flex-1 text-[0.92rem] leading-[1.6] text-[color:var(--ink-secondary)]">
          {listing.shortDescription}
        </p>
        <div className="mt-2 flex items-center justify-between gap-4 border-t border-[color:var(--border-subtle)] pt-4">
          <p className="font-[var(--font-display)] text-[1.05rem] text-[color:var(--ink-primary)]">
            {listing.priceLabel}
            {typeof listing.sizeM2 === "number" && (
              <span className="ml-2 font-[var(--font-mono)] text-[0.7rem] uppercase tracking-[0.14em] text-[color:var(--ink-muted)]">
                · {listing.sizeM2} m²
              </span>
            )}
          </p>
          <a
            href={`/sr/kontakt?subject=${encodeURIComponent(listing.title)}`}
            className="font-[var(--font-mono)] text-[0.72rem] uppercase tracking-[0.14em] text-[color:var(--ink-primary)] underline-offset-4 hover:text-[color:var(--accent-primary)] hover:underline"
          >
            Upit →
          </a>
        </div>
      </div>
    </li>
  );
}

function StatusTag({ status }: { status: ListingStatus }) {
  const tone =
    status === "for-rent"
      ? "bg-[color:var(--ink-primary)]/90 text-[color:var(--ink-on-inverse)]"
      : status === "for-sale"
        ? "bg-[color:var(--accent-primary)] text-[color:var(--ink-on-inverse)]"
        : "bg-[color:var(--ink-muted)]/80 text-[color:var(--ink-on-inverse)]";
  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-[3px] font-[var(--font-mono)] text-[0.62rem] uppercase tracking-[0.16em]",
        tone,
      )}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}
