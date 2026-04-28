import type { RealEstateContent } from "../types";

export const realEstate: RealEstateContent = {
  meta: {
    title: "Real Estate",
    description:
      "A portfolio of commercial premises in Belgrade with institutional tenants, ~24,000 m² of land in Lazarevac's industrial zone with 150 m of frontage on the Ibarska highway, and active offers for rent, sale and acquisition.",
  },

  hero: {
    eyebrow: "Argos Real Estate",
    headline: "Institutional-calibre real estate, owned by the group.",
    subhead:
      "Argos Emporio Group's real-estate company operates through the acquisition, sale and leasing of investment properties — commercial units, office space and serviced apartments — in Belgrade and Lazarevac.",
    ctas: [
      {
        label: "Active listings",
        href: "#ponude",
        variant: "primary",
      },
      {
        label: "Investment cooperation",
        href: "/en/kontakt?subject=investment",
        variant: "secondary",
      },
    ],
    aside: {
      ariaLabel: "Overview",
      items: [
        { label: "Long-term tenants", value: "6+" },
        { label: "Plots in the zone", value: "~24,000 m²" },
        { label: "Frontage on Ibarska", value: "150 m" },
      ],
    },
  },

  portfolio: {
    eyebrow: "Portfolio with long-term tenants",
    headline:
      "Our tenants include banks, telecom operators and leading pharmacies.",
    intro:
      "Tenant quality is a proxy for location quality. The premises in our portfolio are leased long-term to institutional users — the most direct confirmation of asset value.",
    entries: [
      {
        key: "raiffeisen",
        tenant: "Raiffeisen Bank",
        address: "Address pending",
        propertyType: "retail",
        note: "Long-term lease",
      },
      {
        key: "nlb",
        tenant: "NLB Komercijalna Banka",
        address: "Marijane Gregoran 56, Belgrade",
        propertyType: "retail",
        note: "Long-term lease",
      },
      {
        key: "mts",
        tenant: "MTS (Telekom Srbija)",
        address: "Address pending",
        propertyType: "retail",
        note: "Long-term lease",
      },
      {
        key: "amelija",
        tenant: "Apoteka Amelija",
        address: "Address pending",
        propertyType: "retail",
        note: "Long-term lease",
      },
      {
        key: "metalac",
        tenant: "Metalac",
        address: "Cara Nikolaja 77, Vračar, Belgrade",
        propertyType: "retail",
        note: "Long-term lease",
      },
      {
        key: "premium-pet",
        tenant: "Premium Pet",
        address: "Savski Venac (near Pink), Belgrade",
        propertyType: "retail",
        note: "Long-term lease",
      },
      {
        key: "victory-60",
        tenant: "Available for rent / sale",
        address: "Victory Gardens, Čukarica, Belgrade",
        propertyType: "apartment",
        sizeM2: 60,
        note: "Serviced apartment in a modern residential complex",
      },
      {
        key: "maksima-101",
        tenant: "Available for rent / sale",
        address: "Maksima Gorkog 73, Vračar, Belgrade",
        propertyType: "apartment",
        sizeM2: 101,
        note: "Serviced apartment",
      },
      {
        key: "parking-bg",
        tenant: "Available for rent",
        address: "Belgrade — multiple locations",
        propertyType: "parking",
        note: "Garage parking spaces",
      },
    ],
    typeLabels: {
      retail: "Commercial unit",
      office: "Office",
      apartment: "Serviced apartment",
      industrial: "Industrial land",
      parking: "Garage parking space",
      equipment: "Equipment",
      vehicle: "Vehicle",
    },
  },

  industrial: {
    eyebrow: "Lazarevac industrial zone",
    headline: "Around 24,000 m² of land with 150 m of frontage on the Ibarska highway.",
    intro:
      "Plots in Lazarevac's industrial zone, ready for development — logistics centres, production plants, warehousing. Available for joint investment with the group or for outright sale, with full documentation for industrial and commercial construction.",
    plots: [
      {
        key: "plot-1",
        label: "Plot 1",
        sizeM2: 6700,
      },
      {
        key: "plot-2",
        label: "Plot 2",
        sizeM2: 12300,
      },
      {
        key: "plot-dc",
        label: "Plot with distribution centre",
        sizeM2: 5000,
        note: "The group's existing distribution centre",
      },
    ],
    totalSizeM2: 24000,
    ibarskaFrontageMeters: 150,
    infrastructure: [
      "Substation",
      "Municipal water",
      "Fibre internet",
      "Documentation for industrial and commercial construction",
    ],
    ctas: [
      {
        label: "Send an inquiry",
        href: "/en/kontakt?subject=lazarevac-industrial-zone",
        variant: "primary",
      },
    ],
    totalLabel: "Total / pending",
    mapAriaLabel: "Industrial-zone map — coming soon",
    mapTodoLabel: "TODO · map",
    frontageAnnotation: "150 M · IBARSKA HIGHWAY",
  },

  planned: {
    eyebrow: "In development",
    headline: "Projects in preparation.",
    items: [
      {
        key: "gornji-grad",
        title: "Mixed-use building — Lazarevac, Gornji Grad",
        location: "Lazarevac, Gornji Grad",
        description:
          "Planned construction of a multi-purpose commercial-residential building on one of the most attractive locations in town. Storey count and gross floor area — to be confirmed.",
        status: "In preparation",
      },
      {
        key: "fruit-veg",
        title: "Wholesale of fresh fruit and vegetables",
        location: "Distribution centre, Lazarevac",
        description:
          "Reorganisation and expansion of the distribution centre to launch wholesale of fresh fruit and vegetables, in partnership with leading importers and producers in Serbia.",
        status: "Planned for H1 2026",
      },
    ],
  },

  listings: {
    eyebrow: "Active listings",
    headline: "Available units in the portfolio.",
    intro:
      "Currently available — for rent, sale or exchange. Filter by type and status. For detailed information about any unit, get in touch via the contact form.",
    items: [
      {
        key: "listing-victory-60",
        title: "Serviced apartment 60 m², Victory Gardens",
        type: "apartment",
        status: "for-rent",
        location: "Čukarica, Belgrade",
        sizeM2: 60,
        priceLabel: "On request",
        shortDescription:
          "Fully fitted serviced apartment in the modern residential-commercial Victory Gardens complex.",
        imagePlaceholder: "Victory Gardens, complex façade",
      },
      {
        key: "listing-maksima-101",
        title: "Serviced apartment 101 m², Maksima Gorkog 73",
        type: "apartment",
        status: "for-rent",
        location: "Vračar, Belgrade",
        sizeM2: 101,
        priceLabel: "On request",
        shortDescription:
          "Spacious serviced apartment in Vračar — well suited to law firms, consultancies and boutique studios.",
        imagePlaceholder: "Maksima Gorkog 73, Vračar",
      },
      {
        key: "listing-lazarevac-plot-1",
        title: "Industrial plot 6,700 m², Lazarevac",
        type: "industrial",
        status: "for-sale",
        location: "Industrial zone, Lazarevac",
        sizeM2: 6700,
        priceLabel: "On request",
        shortDescription:
          "Plot with full infrastructure (substation, water, fibre). Suited to logistics and production facilities.",
        imagePlaceholder: "Industrial zone, Lazarevac",
      },
      {
        key: "listing-lazarevac-plot-2",
        title: "Industrial plot 12,300 m², Lazarevac",
        type: "industrial",
        status: "for-sale",
        location: "Industrial zone, Lazarevac",
        sizeM2: 12300,
        priceLabel: "On request",
        shortDescription:
          "The largest available plot in the portfolio, with frontage on the Ibarska highway. Ideal for larger-format distribution centres.",
        imagePlaceholder: "Plot 12,300 m², Lazarevac",
      },
      {
        key: "listing-parking-bg",
        title: "Garage parking spaces, Belgrade",
        type: "parking",
        status: "for-rent",
        location: "Several locations in Belgrade",
        priceLabel: "From €80 / month",
        shortDescription:
          "A portfolio of enclosed garage spaces across several Belgrade municipalities. Available for long-term lease and sale.",
        imagePlaceholder: "Garage in Belgrade",
      },
      {
        key: "listing-gastro-equip",
        title: "HoReCa gastro equipment — clearance",
        type: "equipment",
        status: "for-sale",
        location: "Lazarevac warehouse",
        priceLabel: "On request",
        shortDescription:
          "Sets of gastro equipment for cafés and restaurants — fridges, refrigerated displays, inventory. Item list available on request.",
        imagePlaceholder: "Gastro equipment, warehouse",
      },
    ],
    filterToolbarAriaLabel: "Listing filters",
    filterTypeLabel: "Type",
    filterStatusLabel: "Status",
    filterAllLabel: "All",
    countTemplate: "{shown} of {total} units",
    emptyText: "No listings match the current filter.",
    emptyResetLabel: "Reset filters",
    unitCtaLabel: "Inquire →",
    photoTodoLabel: "TODO · photography",
    typeLabels: {
      retail: "Commercial unit",
      office: "Office",
      apartment: "Serviced apartment",
      industrial: "Industrial land",
      parking: "Parking space",
      equipment: "Equipment",
      vehicle: "Vehicle",
    },
    statusLabels: {
      "for-rent": "For rent",
      "for-sale": "For sale",
      leased: "Leased",
    },
  },

  investmentInterest: {
    eyebrow: "Investment appetite",
    headline: "Looking for new partners and opportunities.",
    body:
      "The group is actively expanding its portfolio and open to concrete proposals. Each proposal is assessed by our advisory team and you receive a response within a clearly defined timeframe.",
    bullets: [
      "Acquisition of commercial units in new developments — focused on locations suited to long-term tenancy",
      "Joint investment in the development of the Lazarevac industrial zone",
      "Recapitalisation of individual Argos Emporio member companies",
      "Sale or exchange of existing units from the portfolio",
    ],
    cta: {
      label: "Propose cooperation",
      href: "/en/kontakt?subject=investment",
      variant: "primary",
    },
  },
};
