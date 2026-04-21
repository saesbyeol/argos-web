import { notFound } from "next/navigation";
import { isLocale } from "@/lib/utils";

// TODO(locale): full locale dispatch lands in session 3 with next-intl.
// For now /sr is the only valid locale; /en returns 404 to avoid broken pages.
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale) || locale !== "sr") notFound();
  return <>{children}</>;
}
