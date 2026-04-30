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
  /** CSS object-position override when the image is rendered with object-cover. */
  objectPosition?: string;
}

/* ========================================================================
   Home page
   ======================================================================== */

export interface HeroAsideItem {
  label: string;
  value: string;
}

export interface HeroContent {
  eyebrow: string;
  headline: string;
  /** Short supporting paragraph under the display headline. */
  subhead: string;
  ctas: [Cta, Cta] | [Cta];
  /** Optional right-rail metadata block shown beside the headline. */
  aside?: {
    ariaLabel: string;
    items: HeroAsideItem[];
  };
  /** Optional headquarters photograph — rendered as a tall right-side
   *  panel with parallax. The caption is overlaid bottom-left of the
   *  image. */
  backdrop?: {
    src: string;
    /** Empty string is acceptable when the image is purely decorative,
     *  but for the right-panel hero the photo IS content — supply
     *  meaningful alt text. */
    alt: string;
    /** Mono caption overlaid bottom-left over the image. */
    caption?: string;
  };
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
  /** Real photograph for the preview. When present, replaces the placeholder. */
  image?: ImageRef;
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
  /** Eyebrow label above the membership callout. */
  membershipLabel: string;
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
    /** Italicised footnote shown beside the section headline. */
    footnote: string;
    /** Prefix shown when a stat is provisional, e.g. "U potvrdi · " / "Pending · ". */
    provisionalPrefix: string;
    items: Stat[];
  };
  divisions: {
    eyebrow: string;
    headline: string;
    intro: string;
    /** Pill label rendered next to standby divisions. */
    standbyLabel: string;
    /** Hover affordance ("Otkrij" / "Discover") next to each row on desktop. */
    discoverLabel: string;
    /** Mono caption used for the placeholder photo overlay. */
    photoTodoLabel: string;
    items: DivisionSummary[];
  };
  /** Tagline rendered to the right of the brand-marquee label. */
  brandsSubline: string;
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
  /** Label rendered below the plot list ("Ukupno / na potvrdu" / "Total / pending"). */
  totalLabel: string;
  /** Aria-label of the placeholder map block. */
  mapAriaLabel: string;
  /** Mono badge inside the map placeholder ("TODO · mapa"). */
  mapTodoLabel: string;
  /** Annotation drawn on the map for the Ibarska frontage. */
  frontageAnnotation: string;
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
    /** Display labels for property-type meta cells. */
    typeLabels: Record<PropertyType, string>;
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
    /** Aria-label of the filter toolbar. */
    filterToolbarAriaLabel: string;
    /** Mono label for the property-type filter group. */
    filterTypeLabel: string;
    /** Mono label for the status filter group. */
    filterStatusLabel: string;
    /** Label used for the "all" filter pill. */
    filterAllLabel: string;
    /** Template for the count line, e.g. "{shown} od {total} jedinica". Use {shown} and {total} placeholders. */
    countTemplate: string;
    /** Empty-state copy when the current filters yield no results. Sentence fragment, period appended in component. */
    emptyText: string;
    /** Inline reset action shown after `emptyText`. */
    emptyResetLabel: string;
    /** Per-card "send inquiry" CTA. */
    unitCtaLabel: string;
    /** Mono badge inside the placeholder photo. */
    photoTodoLabel: string;
    /** Display labels for property-type meta cells. */
    typeLabels: Record<PropertyType, string>;
    /** Display labels for listing status pills. */
    statusLabels: Record<ListingStatus, string>;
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
   Stub pages (placeholder division / contact pages)
   ======================================================================== */

export interface StubPageContent {
  meta: { title: string; description: string };
  hero: HeroContent;
  placeholder: {
    heading: string;
    body: string;
  };
  /** Mono footnote rendered under the placeholder body. */
  footerNote: string;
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
  /** Misc UI strings that don't sit under any single content section. */
  ui: {
    nav: {
      primaryAriaLabel: string;
      languageGroupAriaLabel: string;
      burgerOpenLabel: string;
      burgerCloseLabel: string;
      menuSrLabel: string;
      mobileMenuAriaLabel: string;
      mobileNavAriaLabel: string;
      mobileContactLabel: string;
    };
    trustBar: {
      ariaLabel: string;
    };
  };
}
