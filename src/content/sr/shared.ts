import type { SharedContent } from "../types";

export const shared: SharedContent = {
  company: {
    legalName: "Argos Emporio Group",
    shortName: "Argos Emporio",
    foundedYear: 1993,
    registration: {
      // TODO(content): matični broj i PIB — klijent da potvrdi oba.
      mbr: undefined,
      pib: undefined,
    },
    address: {
      street: "Ibarski put 2",
      city: "Lazarevac, Beograd",
      postalCode: "11550",
      country: "Srbija",
    },
    contacts: {
      emailGeneral: "office@argoshellas.rs",
      phones: ["+381 11 8122 011", "+381 11 8122 010"],
    },
    hours: [
      { days: "Pon – Pet", hours: "07:30 – 15:30" },
      { days: "Subota", hours: "07:30 – 15:00" },
      { days: "Nedelja", hours: "neradni dan" },
    ],
  },

  brandSummary: {
    // 25+ godina za najveće brendove — dokumentovano u brief §3.1 i §4.
    yearsDistributing: 25,
    // TODO(content): klijent da potvrdi tačan broj ekskluzivnih distributerskih
    // ugovora (sada se u copy-ju koristi "preko 14" što pokriva listu iz brief §4).
    brandCount: 14,
  },

  nav: {
    primary: [
      { label: "Maloprodaja & Veleprodaja", href: "/sr/maloprodaja-veleprodaja" },
      { label: "HoReCa", href: "/sr/horeca" },
      { label: "Nekretnine", href: "/sr/real-estate" },
      { label: "ImpEx", href: "/sr/impex" },
      { label: "Kontakt", href: "/sr/kontakt" },
    ],
    localeToggle: { sr: "SR", en: "EN" },
  },

  footer: {
    tagline:
      "Srpsko-grčka holding kompanija sa 33 godine tradicije. Maloprodaja i veleprodaja, HoReCa, nekretnine i uvoz iz Lazarevca.",
    sections: [
      {
        heading: "Grupa",
        links: [
          { label: "Maloprodaja & Veleprodaja", href: "/sr/maloprodaja-veleprodaja" },
          { label: "HoReCa Master", href: "/sr/horeca" },
          { label: "Real Estate", href: "/sr/real-estate" },
          { label: "ImpEx", href: "/sr/impex" },
        ],
      },
      {
        heading: "Kompanija",
        links: [
          { label: "O nama", href: "/sr/#o-nama" },
          { label: "Investicione prilike", href: "/sr/real-estate#investicije" },
          { label: "Ruta Concept Wine Bar", href: "/sr/horeca#ruta" },
          { label: "Kontakt", href: "/sr/kontakt" },
        ],
      },
      {
        heading: "Informacije",
        links: [
          // TODO(content): URL politike privatnosti, uslova korišćenja i kolačića.
          { label: "Politika privatnosti", href: "/sr/privatnost" },
          { label: "Uslovi korišćenja", href: "/sr/uslovi" },
          { label: "Kolačići", href: "/sr/kolacici" },
        ],
      },
    ],
    copyright: "© ${year} Argos Emporio Group. Sva prava zadržana.",
  },

  ui: {
    nav: {
      primaryAriaLabel: "Glavna navigacija",
      languageGroupAriaLabel: "Jezik",
      burgerOpenLabel: "Otvori meni",
      burgerCloseLabel: "Zatvori meni",
      menuSrLabel: "Meni",
      mobileMenuAriaLabel: "Navigacija",
      mobileNavAriaLabel: "Glavna navigacija",
      mobileContactLabel: "Kontakt",
    },
    trustBar: {
      ariaLabel: "Institucionalne potvrde",
    },
  },
};
