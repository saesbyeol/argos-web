import type { SharedContent } from "../types";

export const shared: SharedContent = {
  company: {
    legalName: "Argos Emporio Group",
    shortName: "Argos Emporio",
    foundedYear: 1993,
    registration: {
      mbr: undefined,
      pib: undefined,
    },
    address: {
      street: "Ibarski put 2",
      city: "Lazarevac, Belgrade",
      postalCode: "11550",
      country: "Serbia",
    },
    contacts: {
      emailGeneral: "office@argoshellas.rs",
      phones: ["+381 11 8122 011", "+381 11 8122 010"],
    },
    hours: [
      { days: "Mon – Fri", hours: "07:30 – 15:30" },
      { days: "Saturday", hours: "07:30 – 15:00" },
      { days: "Sunday", hours: "closed" },
    ],
  },

  brandSummary: {
    yearsDistributing: 25,
    brandCount: 14,
  },

  nav: {
    primary: [
      { label: "Retail & Wholesale", href: "/en/maloprodaja-veleprodaja" },
      { label: "HoReCa", href: "/en/horeca" },
      { label: "Real Estate", href: "/en/real-estate" },
      { label: "ImpEx", href: "/en/impex" },
      { label: "Contact", href: "/en/kontakt" },
    ],
    localeToggle: { sr: "SR", en: "EN" },
  },

  footer: {
    tagline:
      "A Serbian-Greek holding company with 33 years of continuity. Retail and wholesale, HoReCa, real estate and import — based in Lazarevac.",
    sections: [
      {
        heading: "Group",
        links: [
          { label: "Retail & Wholesale", href: "/en/maloprodaja-veleprodaja" },
          { label: "HoReCa Master", href: "/en/horeca" },
          { label: "Real Estate", href: "/en/real-estate" },
          { label: "ImpEx", href: "/en/impex" },
        ],
      },
      {
        heading: "Company",
        links: [
          { label: "About us", href: "/en/#o-nama" },
          { label: "Investment opportunities", href: "/en/real-estate#investicije" },
          { label: "Ruta Concept Wine Bar", href: "/en/horeca#ruta" },
          { label: "Contact", href: "/en/kontakt" },
        ],
      },
      {
        heading: "Information",
        links: [
          { label: "Privacy policy", href: "/en/privatnost" },
          { label: "Terms of use", href: "/en/uslovi" },
          { label: "Cookies", href: "/en/kolacici" },
        ],
      },
    ],
    copyright: "© ${year} Argos Emporio Group. All rights reserved.",
  },

  ui: {
    nav: {
      primaryAriaLabel: "Main navigation",
      languageGroupAriaLabel: "Language",
      burgerOpenLabel: "Open menu",
      burgerCloseLabel: "Close menu",
      menuSrLabel: "Menu",
      mobileMenuAriaLabel: "Navigation",
      mobileNavAriaLabel: "Main navigation",
      mobileContactLabel: "Contact",
    },
    trustBar: {
      ariaLabel: "Institutional credentials",
    },
  },
};
