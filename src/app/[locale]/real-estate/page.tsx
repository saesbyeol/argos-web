import type { Metadata } from "next";
import { realEstate } from "@/content/sr/realEstate";
import { PageHero } from "@/components/real-estate/PageHero";
import { PortfolioList } from "@/components/real-estate/PortfolioList";
import { IndustrialZone } from "@/components/real-estate/IndustrialZone";
import { PlannedDevelopments } from "@/components/real-estate/PlannedDevelopments";
import { ListingsGrid } from "@/components/real-estate/ListingsGrid";
import { InvestmentInterest } from "@/components/real-estate/InvestmentInterest";

export const metadata: Metadata = {
  title: realEstate.meta.title,
  description: realEstate.meta.description,
};

export default function RealEstatePage() {
  return (
    <>
      <PageHero hero={realEstate.hero} />
      <PortfolioList
        eyebrow={realEstate.portfolio.eyebrow}
        headline={realEstate.portfolio.headline}
        intro={realEstate.portfolio.intro}
        entries={realEstate.portfolio.entries}
      />
      <IndustrialZone content={realEstate.industrial} />
      <PlannedDevelopments
        eyebrow={realEstate.planned.eyebrow}
        headline={realEstate.planned.headline}
        items={realEstate.planned.items}
      />
      <ListingsGrid
        eyebrow={realEstate.listings.eyebrow}
        headline={realEstate.listings.headline}
        intro={realEstate.listings.intro}
        items={realEstate.listings.items}
      />
      <InvestmentInterest content={realEstate.investmentInterest} />
    </>
  );
}
