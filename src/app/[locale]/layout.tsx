import type { Metadata } from "next";
import { Fraunces, Instrument_Sans, IBM_Plex_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { isLocale, SUPPORTED_LOCALES } from "@/lib/utils";
import { getContent } from "@/content";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import "../globals.css";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  preload: true,
});

const instrument = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-instrument",
  display: "swap",
  weight: ["400", "500", "600"],
  preload: true,
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-plex-mono",
  display: "swap",
  weight: ["400", "500"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://argoshellas.rs"),
  title: {
    default: "Argos Emporio Group",
    template: "%s — Argos Emporio Group",
  },
  icons: { icon: "/favicon.ico" },
  robots: { index: true, follow: true },
};

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { shared } = getContent(locale);

  return (
    <html
      lang={locale}
      className={`${fraunces.variable} ${instrument.variable} ${plexMono.variable}`}
    >
      {/* `suppressHydrationWarning` is for browser extensions (Grammarly et al.)
          that inject attributes on <body> before React hydrates. The
          `relative` is required so motion's `useScroll` can compute scroll
          offsets against a positioned scroll container. */}
      <body className="relative min-h-dvh antialiased" suppressHydrationWarning>
        <Nav locale={locale} shared={shared} />
        {/*
          The fixed Nav is 64/72px tall. Pages opt into clearing that space
          themselves by rendering a `<NavOffset />` at the top — the homepage
          deliberately *doesn't*, so its full-bleed hero photo can extend up
          underneath the translucent nav.
        */}
        <main id="main">{children}</main>
        <Footer locale={locale} shared={shared} />
      </body>
    </html>
  );
}
