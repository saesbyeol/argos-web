import type { StubPageContent } from "../types";

/**
 * Stub page heroes for divisions / contact pages that land in session 2.
 * Each page renders a real hero with an "Uskoro" placeholder body, so the
 * nav links all resolve to real content and the layout stays consistent.
 */

export const mpvpStub: StubPageContent = {
  meta: {
    title: "Maloprodaja & Veleprodaja",
    description:
      "Šest supermarketa, pet drinkstore objekata i veleprodajni centar u Lazarevcu. Stranica u pripremi.",
  },
  hero: {
    eyebrow: "Argos MP/VP",
    headline: "Maloprodaja i veleprodaja pića i FMCG.",
    subhead:
      "Distributer vodećih brendova preko 25 godina, 6 supermarketa i 5 drinkstore objekata. Detaljna prezentacija divizije biće objavljena naredne sedmice.",
    ctas: [
      { label: "Kontakt", href: "/sr/kontakt", variant: "secondary" },
    ],
  },
  placeholder: {
    heading: "Uskoro",
    body:
      "Ova stranica je u pripremi. Do objave detaljne prezentacije MP/VP divizije, sve konkretne upite možete poslati preko kontakt forme — odgovaramo u roku od jednog radnog dana.",
  },
  footerNote: "— stranica će biti proširena u sledećoj sesiji —",
};

export const horecaStub: StubPageContent = {
  meta: {
    title: "HoReCa Master",
    description:
      "33 godine iskustva u ugostiteljskom sektoru. Pića, voće i povrće, hemija, papir, gastro oprema i led. Stranica u pripremi.",
  },
  hero: {
    eyebrow: "Argos HoReCa Master",
    headline: "Kompletna ponuda za ugostitelje.",
    subhead:
      "Od pića i svežeg voća i povrća, do gastro opreme, hemije, papirne galanterije i leda u svim formatima. U sastavu je i Ruta Concept Wine Bar.",
    ctas: [
      { label: "Kontakt", href: "/sr/kontakt", variant: "secondary" },
    ],
  },
  placeholder: {
    heading: "Uskoro",
    body:
      "Ova stranica je u pripremi. Detaljna prezentacija HoReCa divizije i Ruta Concept Wine Bara biće objavljena naredne sedmice.",
  },
  footerNote: "— stranica će biti proširena u sledećoj sesiji —",
};

export const impexStub: StubPageContent = {
  meta: {
    title: "ImpEx",
    description:
      "ImpEx aktivnosti trenutno su na čekanju, ali divizija ostaje otvorena za zanimljive prilike u oba pravca — uvoz i izvoz.",
  },
  hero: {
    eyebrow: "Argos ImpEx — na čekanju",
    headline: "Uvoz i izvoz — otvoreni za prave prilike.",
    subhead:
      "Istorijski nosioci uvoza za Balconi (Italija), Disney konditorske licence i MG Distillery (Španija). Aktivnosti privremeno pauzirane odlukom uprave grupe; divizija ostaje formalno otvorena za nove ideje.",
    ctas: [
      { label: "Predložite saradnju", href: "/sr/kontakt?subject=impex", variant: "primary" },
    ],
  },
  placeholder: {
    heading: "Divizija je na čekanju",
    body:
      "Vrh uprave grupe privremeno je pauzirao aktivnosti ImpEx divizije u iščekivanju pravih prilika. Kontinuirano tražimo zanimljive proizvode za srpsko tržište i spremni smo na razgovor u oba pravca — uvoz i izvoz. Pošaljite konkretan predlog i javićemo vam se.",
  },
  footerNote: "— stranica će biti proširena u sledećoj sesiji —",
};

export const kontaktStub: StubPageContent = {
  meta: {
    title: "Kontakt",
    description:
      "Kontakt podaci, adresa i radno vreme. Puna kontakt stranica sa formom i mapom biće objavljena naredne sedmice.",
  },
  hero: {
    eyebrow: "Kontakt",
    headline: "Javite se — pišemo iz Lazarevca.",
    subhead:
      "Kancelarija u Lazarevcu, 25 km od centra Beograda. Za sve konkretne upite, koristite e-mail ili brojeve telefona.",
    ctas: [
      { label: "office@argoshellas.rs", href: "mailto:office@argoshellas.rs", variant: "primary" },
      { label: "+381 11 8122 011", href: "tel:+381118122011", variant: "secondary" },
    ],
  },
  placeholder: {
    heading: "Kontakt forma — uskoro",
    body:
      "Puna kontakt stranica — sa formom, mapom, timskim kontaktima i registracionim podacima — biće objavljena u narednoj iteraciji. Do tada, sve upite prihvatamo preko e-maila i telefona.",
  },
  footerNote: "— stranica će biti proširena u sledećoj sesiji —",
};
