import type { Metadata } from "next";
import { home } from "@/content/sr/home";
import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { BrandMarquee } from "@/components/home/BrandMarquee";
import { NumbersSection } from "@/components/home/NumbersSection";
import { DivisionsOverview } from "@/components/home/DivisionsOverview";
import { OriginStory } from "@/components/home/OriginStory";
import { InvestmentAppetite } from "@/components/home/InvestmentAppetite";
import { ContactCta } from "@/components/home/ContactCta";

export const metadata: Metadata = {
  title: home.meta.title,
  description: home.meta.description,
};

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

export default function HomePage() {
  return (
    <>
      <OrganizationLd />
      <Hero hero={home.hero} />
      <TrustBar data={home.trustBar} />
      <BrandMarquee label={home.brandsLabel} brands={home.brands} />
      <NumbersSection
        eyebrow={home.stats.eyebrow}
        headline={home.stats.headline}
        items={home.stats.items}
      />
      <DivisionsOverview
        eyebrow={home.divisions.eyebrow}
        headline={home.divisions.headline}
        intro={home.divisions.intro}
        items={home.divisions.items}
      />
      <OriginStory content={home.originStory} />
      <InvestmentAppetite content={home.investment} />
      <ContactCta content={home.contactCta} />
    </>
  );
}
