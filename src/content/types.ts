/**
 * Content type definitions.
 *
 * This file mirrors the eventual Sanity schema — nested, named, and typed to
 * make the phase-2 migration mechanical. Treat these shapes as schema contracts:
 * renaming a field here should imply a rename in Sanity later.
 *
 * Convention:
 *   - Plain strings are always inline copy.
 *   - `RichText` is reserved for paragraphs that may need formatting later.
 *   - IDs (`key`, `slug`) are stable identifiers for keys / hashes / CMS refs.
 *   - "sr-only" ARIA strings live alongside the visible copy they describe.
 */

/* ========================================================================
   Shared primitives
   ======================================================================== */

export type Slug = string;
export type RichText = string; // TODO(cms): upgrade to PortableText when Sanity lands

export interface Cta {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ImageRef {
  /** Path or URL. Use next/image remote-pattern entries for non-local sources. */
  src: string;
  alt: string;
  /** Intrinsic dimensions — required for next/image unless using `fill`. */
  width?: number;
  height?: number;
}

/* ========================================================================
   Home page
   ======================================================================== */

export interface HeroContent {
  eyebrow: string;
  headline: string;
  /** Short supporting paragraph under the display headline. */
  subhead: string;
  ctas: [Cta, Cta] | [Cta];
}

export interface TrustBarItem {
  /** Short institutional statement, typographic only — no icons. */
  label: string;
}

export interface TrustBarContent {
  items: TrustBarItem[];
}

export interface Brand {
  key: string;
  name: string;
  /** External or optimized URL. Prefer brand press-kit SVGs. */
  logoUrl: string;
  /** Intrinsic dimensions of the source image — needed for next/image. */
  width: number;
  height: number;
  /** Years of distributor relationship, if notable. */
  sinceYears?: number;
}

export interface Stat {
  /** Numeric value rendered by the counter (0 → target). */
  value: number;
  /** Optional prefix like "~" for approximate figures. */
  prefix?: string;
  /** Optional suffix like "m²" or "+". */
  suffix?: string;
  label: string;
  /** Set when the figure is preliminary and awaiting client confirmation. */
  provisional?: boolean;
}

export interface DivisionSummary {
  key: "mpvp" | "horeca" | "realEstate" | "impex";
  slug: Slug;
  /** Short name for nav / list headers, e.g. "Maloprodaja & Veleprodaja". */
  name: string;
  /** One-line headline capturing the division's essence. */
  tagline: string;
  /** Two-line description rendered under the heading in the editorial list. */
  description: string;
  /** Status flag — used for e.g. "Na čekanju" labels on ImpEx. */
  status?: "active" | "standby";
  /** Image shown on hover in the divisions overview. Placeholder allowed. */
  imagePlaceholder: { caption: string; tone: "warm" | "cool" };
}

export interface OriginStoryContent {
  eyebrow: string;
  pullQuote: {
    text: string;
    attribution: string;
  };
  body: RichText[];
  /** Greek Embassy Trade Section callout. */
  membership: string;
}

export interface InvestmentPriority {
  key: string;
  title: string;
  description: string;
}

export interface InvestmentAppetiteContent {
  eyebrow: string;
  headline: string;
  intro: string;
  priorities: InvestmentPriority[];
}

export interface ContactCtaContent {
  eyebrow: string;
  headline: string;
  body: string;
  cta: Cta;
}

export interface HomeContent {
  meta: {
    title: string;
    description: string;
  };
  hero: HeroContent;
  trustBar: TrustBarContent;
  brands: Brand[];
  /** Supporting label above the brand marquee (optional). */
  brandsLabel: string;
  stats: {
    eyebrow: string;
    headline: string;
    items: Stat[];
  };
  divisions: {
    eyebrow: string;
    headline: string;
    intro: string;
    items: DivisionSummary[];
  };
  originStory: OriginStoryContent;
  investment: InvestmentAppetiteContent;
  contactCta: ContactCtaContent;
}

/* ========================================================================
   Real Estate page
   ======================================================================== */

export type PropertyType =
  | "retail"
  | "office"
  | "apartment"
  | "industrial"
  | "parking"
  | "equipment"
  | "vehicle";

export type ListingStatus = "for-rent" | "for-sale" | "leased";

export interface TenantPortfolioEntry {
  key: string;
  /** Tenant commercial name, e.g. "Raiffeisen Bank". */
  tenant: string;
  /** Free-form address or neighborhood label. "Lokacija u pripremi" if missing. */
  address: string;
  propertyType: PropertyType;
  /** Approximate area in m², if disclosed. */
  sizeM2?: number;
  /** Note shown alongside the row — e.g. "dugoročni zakup". */
  note?: string;
}

export interface IndustrialPlot {
  key: string;
  label: string;
  sizeM2: number;
  /** Free-form note, e.g. "sa postojećim distributivnim centrom". */
  note?: string;
}

export interface IndustrialZoneContent {
  eyebrow: string;
  headline: string;
  intro: RichText;
  plots: IndustrialPlot[];
  totalSizeM2: number;
  /** Meters of frontage on Ibarska magistrala. */
  ibarskaFrontageMeters: number;
  infrastructure: string[];
  ctas: Cta[];
}

export interface PlannedDevelopment {
  key: string;
  title: string;
  location: string;
  description: RichText;
  /** Status label, e.g. "U pripremi", "Projektovanje". */
  status: string;
}

export interface Listing {
  key: string;
  title: string;
  type: PropertyType;
  status: ListingStatus;
  location: string;
  sizeM2?: number;
  /** Display string — e.g. "€1.450 / mesec" or "Na upit". */
  priceLabel: string;
  shortDescription: string;
  /** Placeholder caption shown inside the image frame until a real photo lands. */
  imagePlaceholder: string;
}

export interface RealEstateContent {
  meta: {
    title: string;
    description: string;
  };
  hero: HeroContent;
  portfolio: {
    eyebrow: string;
    headline: string;
    intro: RichText;
    entries: TenantPortfolioEntry[];
  };
  industrial: IndustrialZoneContent;
  planned: {
    eyebrow: string;
    headline: string;
    items: PlannedDevelopment[];
  };
  listings: {
    eyebrow: string;
    headline: string;
    intro: string;
    items: Listing[];
  };
  investmentInterest: {
    eyebrow: string;
    headline: string;
    body: RichText;
    bullets: string[];
    cta: Cta;
  };
}

/* ========================================================================
   Shared / global
   ======================================================================== */

export interface CompanyInfo {
  legalName: string;
  shortName: string;
  foundedYear: number;
  /** MBR & PIB are required in Serbian B2B footers. TODO once client confirms. */
  registration: {
    mbr?: string;
    pib?: string;
  };
  address: {
    street: string;
    city: string;
    postalCode: string;
    country: string;
  };
  contacts: {
    emailGeneral: string;
    phones: string[];
  };
  hours: Array<{ days: string; hours: string }>;
}

export interface ShortBrandSummary {
  /** Number of distinct distributor brand relationships (used in copy). */
  brandCount: number;
  /** Rounded-years count, shown in trust bar / footer. */
  yearsDistributing: number;
}

export interface FooterSection {
  heading: string;
  links: NavLink[];
}

export interface SharedContent {
  company: CompanyInfo;
  brandSummary: ShortBrandSummary;
  nav: {
    primary: NavLink[];
    /** Short label for the locale toggle — SR / EN, not flags. */
    localeToggle: { sr: string; en: string };
  };
  footer: {
    tagline: string;
    sections: FooterSection[];
    /** Copyright line template; use ${year} for interpolation. */
    copyright: string;
  };
}
