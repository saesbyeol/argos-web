import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/utils";
import { getContent } from "@/content";
import { StubPage } from "@/components/layout/StubPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const stub = getContent(locale).stubs.kontakt;
  return {
    title: stub.meta.title,
    description: stub.meta.description,
  };
}

export default async function KontaktPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const stub = getContent(locale).stubs.kontakt;
  return <StubPage stub={stub} />;
}
