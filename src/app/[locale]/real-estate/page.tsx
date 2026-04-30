import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/utils";
import { getContent } from "@/content";
import { NavOffset } from "@/components/layout/NavOffset";
import { PageHero } from "@/components/real-estate/PageHero";
import { PortfolioList } from "@/components/real-estate/PortfolioList";
import { IndustrialZone } from "@/components/real-estate/IndustrialZone";
import { PlannedDevelopments } from "@/components/real-estate/PlannedDevelopments";
import { ListingsGrid } from "@/components/real-estate/ListingsGrid";
import { InvestmentInterest } from "@/components/real-estate/InvestmentInterest";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { realEstate } = getContent(locale);
  return {
    title: realEstate.meta.title,
    description: realEstate.meta.description,
  };
}

export default async function RealEstatePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { realEstate } = getContent(locale);

  return (
    <>
      <NavOffset />
      <PageHero hero={realEstate.hero} />
      <PortfolioList
        eyebrow={realEstate.portfolio.eyebrow}
        headline={realEstate.portfolio.headline}
        intro={realEstate.portfolio.intro}
        entries={realEstate.portfolio.entries}
        typeLabels={realEstate.portfolio.typeLabels}
      />
      <IndustrialZone content={realEstate.industrial} />
      <PlannedDevelopments
        eyebrow={realEstate.planned.eyebrow}
        headline={realEstate.planned.headline}
        items={realEstate.planned.items}
      />
      <ListingsGrid
        locale={locale}
        eyebrow={realEstate.listings.eyebrow}
        headline={realEstate.listings.headline}
        intro={realEstate.listings.intro}
        items={realEstate.listings.items}
        filterToolbarAriaLabel={realEstate.listings.filterToolbarAriaLabel}
        filterTypeLabel={realEstate.listings.filterTypeLabel}
        filterStatusLabel={realEstate.listings.filterStatusLabel}
        filterAllLabel={realEstate.listings.filterAllLabel}
        countTemplate={realEstate.listings.countTemplate}
        emptyText={realEstate.listings.emptyText}
        emptyResetLabel={realEstate.listings.emptyResetLabel}
        unitCtaLabel={realEstate.listings.unitCtaLabel}
        photoTodoLabel={realEstate.listings.photoTodoLabel}
        typeLabels={realEstate.listings.typeLabels}
        statusLabels={realEstate.listings.statusLabels}
      />
      <InvestmentInterest content={realEstate.investmentInterest} />
    </>
  );
}
