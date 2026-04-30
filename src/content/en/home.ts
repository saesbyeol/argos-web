import type { Brand, HomeContent } from "../types";

const BRAND_BASE = "https://www.argoshellas.rs/img_argos_one_page";
const brand = (
  key: string,
  name: string,
  file: string,
  size: [number, number],
  sinceYears?: number,
): Brand => ({
  key,
  name,
  logoUrl: `${BRAND_BASE}/${file}`,
  width: size[0],
  height: size[1],
  sinceYears,
});

export const home: HomeContent = {
  meta: {
    title: "Argos Emporio Group — Since 1993",
    description:
      "A holding company with 33 years of continuity. Authorised distributor of leading brands for over 25 years and member of the Economic & Trade Section of the Greek Embassy in Belgrade.",
  },

  hero: {
    eyebrow: "Since 1993",
    headline: "A trading house with 33 years of continuity.",
    subhead:
      "Argos Emporio Group operates from Lazarevac as a holding with four active arms — retail and wholesale, HoReCa, real estate and import. A Serbian-Greek business bridge, founded in 1993.",
    ctas: [
      {
        label: "Meet the group",
        href: "#divizije",
        variant: "primary",
      },
      {
        label: "Let's talk",
        href: "/en/kontakt",
        variant: "secondary",
      },
    ],
    aside: {
      ariaLabel: "Context",
      items: [
        { label: "Headquarters", value: "Lazarevac, 25 km from Belgrade" },
        {
          label: "Origin of the name",
          value: "Argos Orestiko, Kastoria region, northern Greece.",
        },
        {
          label: "Focus",
          value: "Retail and wholesale, HoReCa, real estate, import.",
        },
      ],
    },
    backdrop: {
      src: "/headquarters-lazarevac.jpg",
      alt: "Argos Emporio Group headquarters in Lazarevac at sunset — facade with the ARGOS EMPORIO Group sign",
      caption: "Headquarters · Lazarevac",
    },
  },

  trustBar: {
    items: [
      { label: "Member of the Economic & Trade Section of the Greek Embassy" },
      { label: "Authorised distributor for over 25 years" },
      { label: "Argos Emporio Group, founded in 1993" },
    ],
  },

  brandsLabel: "Exclusive distribution partnerships",
  brandsSubline:
    "More than 25 years of unbroken collaboration with leading brands across beverages, FMCG and cosmetics.",
  brands: [
    brand("coca-cola", "Coca-Cola HBC", "argos-brendovi-coca-cola.jpg", [320, 160], 25),
    brand("heineken", "Heineken", "argos-brendovi-heineken.jpg", [320, 160]),
    brand("pepsi", "PepsiCo", "argos-brendovi-pepsi.jpg", [320, 160]),
    brand("carlsberg", "Carlsberg", "argos-brendovi-carlsberg.jpg", [320, 160]),
    brand("pernod", "Pernod Ricard", "argos-brendovi-pernod-ricard.jpg", [320, 160]),
    brand("diageo", "Diageo", "argos-brendovi-diageo.jpg", [320, 160]),
    brand("henkel", "Henkel", "argos-brendovi-henkel.jpg", [320, 160]),
    brand("knjaz", "Knjaz Miloš", "argos-brendovi-knjaz-milos.jpg", [320, 160]),
    brand("nectar", "Nectar", "argos-brendovi-nectar.jpg", [320, 160]),
    brand("ballantines", "Ballantine's", "argos-brendovi-ballantines.jpg", [320, 160]),
    brand("apatinska", "Apatinska pivara (Molson Coors)", "argos-brendovi-apatinska.jpg", [320, 160]),
    brand("doncafe", "Doncafe", "argos-brendovi-doncafe.jpg", [320, 160]),
    brand("bambi", "Bambi", "argos-brendovi-bambi.jpg", [320, 160]),
    brand("bip", "BIP", "argos-brendovi-bip.jpg", [320, 160]),
  ],

  stats: {
    eyebrow: "At a glance",
    headline: "Scale and continuity, in numbers.",
    footnote:
      "Plain figures. Some are rounded, some are pending client confirmation; all reflect the group's current scale.",
    provisionalPrefix: "Pending · ",
    items: [
      {
        value: 33,
        suffix: "",
        label: "years in continuous operation",
      },
      {
        value: 700,
        prefix: "~",
        label: "clients in the wholesale network",
        provisional: true,
      },
      {
        value: 11,
        label: "retail outlets across Serbia",
      },
      {
        value: 24000,
        prefix: "~",
        suffix: " m²",
        label: "of owned commercial space",
        provisional: true,
      },
    ],
  },

  divisions: {
    eyebrow: "Divisions",
    headline: "Four active arms plus import on standby.",
    intro:
      "The group operates through divisions that share one logistics base, one finance discipline and 33 years of reputation — and differ only in the markets each one serves.",
    standbyLabel: "On standby",
    discoverLabel: "Discover",
    photoTodoLabel: "TODO · photography",
    items: [
      {
        key: "mpvp",
        slug: "maloprodaja-veleprodaja",
        name: "Retail & Wholesale",
        tagline: "Beverage and FMCG distribution through our own network.",
        description:
          "Six supermarkets, five drinkstore outlets and a wholesale centre in Lazarevac. Authorised distributor for over 25 years for Coca-Cola HBC, Carlsberg, Pernod Ricard, Diageo, Heineken, PepsiCo and others.",
        status: "active",
        image: {
          src: "/mpvp-retail.png",
          alt: "Family shopping at an Argos supermarket — cart filled with groceries",
          width: 1122,
          height: 1402,
        },
        imagePlaceholder: {
          caption: "Argos retail outlet",
          tone: "warm",
        },
      },
      {
        key: "horeca",
        slug: "horeca",
        name: "HoReCa Master",
        tagline: "33 years of experience in the hospitality sector.",
        description:
          "A complete offer for hotels, restaurants and cafés — beverages, fresh fruit and vegetables, chemicals, paper goods, gastro equipment and ice in every format. The group also operates Ruta Concept Wine Bar.",
        status: "active",
        image: {
          src: "/horeca-delivery.png",
          alt: "Argos HoReCa courier in uniform delivering a package at a hospitality venue",
          width: 1122,
          height: 1402,
        },
        imagePlaceholder: {
          caption: "HoReCa delivery to a client venue",
          tone: "warm",
        },
      },
      {
        key: "realEstate",
        slug: "real-estate",
        name: "Real Estate",
        tagline: "Institutional-calibre tenants and 24,000 m² of land.",
        description:
          "A portfolio of commercial premises in Belgrade with long-term tenants (Raiffeisen, NLB Komercijalna, MTS, Metalac), plus ~24,000 m² in Lazarevac's industrial zone with 150 m of frontage on the Ibarska highway.",
        status: "active",
        image: {
          src: "/nekretnine.png",
          alt: "Modern office-building corridor — glass-walled meeting rooms on one side and a lift on the other",
          width: 1448,
          height: 1086,
          objectPosition: "center",
        },
        imagePlaceholder: {
          caption: "Commercial premises in the portfolio, Belgrade",
          tone: "cool",
        },
      },
      {
        key: "impex",
        slug: "impex",
        name: "ImpEx",
        tagline: "On standby — open to the right opportunities.",
        description:
          "Historic importer for Balconi (Italy), Disney confectionery licences and MG Distillery (Spain). Activity is paused by management decision; import and export remain on the table for the right opportunity.",
        status: "standby",
        image: {
          src: "/impex-globe.png",
          alt: "Glass globe on a corporate desk with a world map in the background — symbol of import-export business",
          width: 1122,
          height: 1402,
        },
        imagePlaceholder: {
          caption: "Global business reach",
          tone: "cool",
        },
      },
    ],
  },

  originStory: {
    eyebrow: "Origin of the name",
    pullQuote: {
      text: `The name "Argos" comes from Argos Orestiko, a town in the Kastoria region of northern Greece — and from the founder's Serbian-Greek heritage.`,
      attribution: "On the name",
    },
    body: [
      "Argos Emporio Group was founded in 1993 in Lazarevac. From day one the company has been driven by two interlocking ideas — precise trading on the Mediterranean trading-house model, and long-term contracts with foreign partners looking for a reliable counterpart in Serbia.",
      "The Serbian-Greek dimension is not decorative. The owner is of Serbian-Greek origin, and our operations continually rest on a network of business contacts built between the two countries over the past three decades.",
    ],
    membership:
      "Argos is a member of the Economic & Trade Section of the Greek Embassy in Belgrade — the body that fosters Greek-Serbian investment, trade and business cooperation.",
    membershipLabel: "Membership",
  },

  investment: {
    eyebrow: "Investment appetite",
    headline: "Where the group is actively deploying capital.",
    intro:
      "We are open to cooperation along four clearly defined lines. Proposals are reviewed by the group's advisory team.",
    priorities: [
      {
        key: "retail",
        title: "Retail network expansion",
        description:
          "Opening new drinkstore outlets across Belgrade municipalities and the wider region from 2026 onwards. We are also open to acquiring existing retail businesses subject to valuation.",
      },
      {
        key: "products",
        title: "New products for the Serbian market",
        description:
          "Through our import and export arm — we are looking for interesting products that can plug into our distribution capacity and existing client network in HoReCa and FMCG.",
      },
      {
        key: "realEstate",
        title: "Real estate in new developments",
        description:
          "We are interested in acquiring commercial units in new development projects, with a focus on locations that secure stable long-term tenants.",
      },
      {
        key: "recap",
        title: "Recapitalisation of group members",
        description:
          "We are open to strategic partners who would participate in the recapitalisation of individual companies within the group, where it serves a shared goal.",
      },
    ],
  },

  contactCta: {
    eyebrow: "Let's talk",
    headline: "If your business touches any of our areas — get in touch.",
    body:
      "Suppliers, tenants, investors and HoReCa partners — all have a direct line to our office in Lazarevac.",
    cta: {
      label: "Open contact",
      href: "/en/kontakt",
      variant: "primary",
    },
  },
};
