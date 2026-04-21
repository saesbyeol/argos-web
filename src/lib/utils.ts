export type ClassValue = string | number | null | false | undefined;

/** Minimal classname joiner — avoids pulling clsx for a single-utility project. */
export function cn(...inputs: ClassValue[]): string {
  let out = "";
  for (const v of inputs) {
    if (!v && v !== 0) continue;
    out += (out ? " " : "") + v;
  }
  return out;
}

export const DEFAULT_LOCALE = "sr" as const;
export const SUPPORTED_LOCALES = ["sr", "en"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export function isLocale(value: string): value is Locale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}
