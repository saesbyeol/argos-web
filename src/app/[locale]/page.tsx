import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/utils";
import { getContent } from "@/content";
import { NavOffset } from "@/components/layout/NavOffset";
import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { BrandMarquee } from "@/components/home/BrandMarquee";
import { NumbersSection } from "@/components/home/NumbersSection";
import { DivisionsOverview } from "@/components/home/DivisionsOverview";
import { OriginStory } from "@/components/home/OriginStory";
import { InvestmentAppetite } from "@/components/home/InvestmentAppetite";
import { ContactCta } from "@/components/home/ContactCta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { home } = getContent(locale);
  return {
    title: home.meta.title,
    description: home.meta.description,
  };
}

// JSON-LD Organization + LocalBusiness — baseline structured data for the
// homepage. Extended in session 3 once contact + address fields are finalized.
function OrganizationLd() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "Argos Emporio Group",
        url: "https://argoshellas.rs",
        foundingDate: "1993",
        email: "office@argoshellas.rs",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Ibarski put 2",
          addressLocality: "Lazarevac",
          postalCode: "11550",
          addressCountry: "RS",
        },
        telephone: ["+381118122011", "+381118122010"],
      },
      {
        "@type": "LocalBusiness",
        name: "Argos Emporio Group",
        image: "https://argoshellas.rs/og.jpg",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Ibarski put 2",
          addressLocality: "Lazarevac",
          postalCode: "11550",
          addressCountry: "RS",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "07:30",
            closes: "15:30",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Saturday",
            opens: "07:30",
            closes: "15:00",
          },
        ],
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
    />
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { home, shared } = getContent(locale);

  return (
    <>
      <OrganizationLd />
      <NavOffset />
      <Hero hero={home.hero} />
      <TrustBar data={home.trustBar} ariaLabel={shared.ui.trustBar.ariaLabel} />
      <DivisionsOverview
        locale={locale}
        eyebrow={home.divisions.eyebrow}
        headline={home.divisions.headline}
        intro={home.divisions.intro}
        standbyLabel={home.divisions.standbyLabel}
        discoverLabel={home.divisions.discoverLabel}
        photoTodoLabel={home.divisions.photoTodoLabel}
        items={home.divisions.items}
      />
      <BrandMarquee
        label={home.brandsLabel}
        subline={home.brandsSubline}
        brands={home.brands}
      />
      <NumbersSection
        eyebrow={home.stats.eyebrow}
        headline={home.stats.headline}
        footnote={home.stats.footnote}
        provisionalPrefix={home.stats.provisionalPrefix}
        items={home.stats.items}
      />
      <OriginStory content={home.originStory} />
      <InvestmentAppetite content={home.investment} />
      <ContactCta content={home.contactCta} />
    </>
  );
}
