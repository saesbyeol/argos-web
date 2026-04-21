import { notFound } from "next/navigation";
import { isLocale } from "@/lib/utils";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";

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
  return (
    <>
      <Nav />
      {/* Offset to clear the fixed Nav height */}
      <div className="h-16 md:h-[72px]" aria-hidden="true" />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
