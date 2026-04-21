import type { Metadata } from "next";
import { Fraunces, Instrument_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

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
    default: "Argos Emporio Group — Od 1993.",
    template: "%s — Argos Emporio Group",
  },
  description:
    "Argos Emporio Group je holding kompanija sa 33 godine tradicije: maloprodaja i veleprodaja, HoReCa, nekretnine i uvoz — iz Lazarevca, za Srbiju i region.",
  icons: { icon: "/favicon.ico" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "sr_RS",
    siteName: "Argos Emporio Group",
    title: "Argos Emporio Group — Od 1993.",
    description:
      "Srpsko-grčka holding kompanija sa 33 godine tradicije. Ovlašćeni distributer preko 25 godina, član Ekonomsko-trgovinske sekcije Ambasade Grčke u Beogradu.",
  },
};

// TODO(locale): when /en/ is wired in session 3, drive <html lang> from the
// locale param (either via a server helper or by hoisting into [locale]/layout.tsx).
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="sr"
      className={`${fraunces.variable} ${instrument.variable} ${plexMono.variable}`}
    >
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
