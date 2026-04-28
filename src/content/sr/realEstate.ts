import type { RealEstateContent } from "../types";

export const realEstate: RealEstateContent = {
  meta: {
    title: "Nekretnine",
    description:
      "Portfolio poslovnih prostora u Beogradu sa institucionalnim zakupcima, ~24.000 m² zemljišta u industrijskoj zoni Lazarevca sa 150 m fronta na Ibarskoj magistrali, i aktivne ponude za zakup, prodaju i kupovinu.",
  },

  hero: {
    eyebrow: "Argos Real Estate",
    headline: "Nekretnine institucionalnog kalibra, u vlasništvu grupe.",
    subhead:
      "Investiciona kompanija Argos Emporio Grupe posluje kroz kupovinu, prodaju i iznajmljivanje investicionih nekretnina — poslovnih lokala, kancelarijskog prostora i poslovnih apartmana — u Beogradu i Lazarevcu.",
    ctas: [
      {
        label: "Aktivne ponude",
        href: "#ponude",
        variant: "primary",
      },
      {
        label: "Investiciona saradnja",
        href: "/sr/kontakt?subject=investicija",
        variant: "secondary",
      },
    ],
    aside: {
      ariaLabel: "Pregled",
      items: [
        { label: "Dugoročni zakupci", value: "6+" },
        { label: "Parcele u zoni", value: "~24.000 m²" },
        { label: "Front na Ibarskoj mag.", value: "150 m" },
      ],
    },
  },

  portfolio: {
    eyebrow: "Portfolio sa dugoročnim zakupcima",
    headline:
      "Zakupci našeg portfolia su banke, telekomunikacioni operatori i vodeće apoteke.",
    intro:
      "Kvalitet zakupca je pokazatelj kvaliteta lokacije. Prostori u našem portfoliu dugoročno su izdati institucionalnim korisnicima — što je najdirektnija potvrda vrednosti imovine.",
    entries: [
      {
        key: "raiffeisen",
        tenant: "Raiffeisen Bank",
        // TODO(content): tačna adresa lokala Raiffeisen — klijent da potvrdi.
        address: "Lokacija u pripremi",
        propertyType: "retail",
        note: "Dugoročni zakup",
      },
      {
        key: "nlb",
        tenant: "NLB Komercijalna banka",
        address: "Marijane Gregoran 56, Beograd",
        propertyType: "retail",
        note: "Dugoročni zakup",
      },
      {
        key: "mts",
        tenant: "MTS (Telekom Srbija)",
        // TODO(content): tačna adresa lokala MTS — klijent da potvrdi.
        address: "Lokacija u pripremi",
        propertyType: "retail",
        note: "Dugoročni zakup",
      },
      {
        key: "amelija",
        tenant: "Apoteka Amelija",
        // TODO(content): tačna adresa lokala Apoteka Amelija — klijent da potvrdi.
        address: "Lokacija u pripremi",
        propertyType: "retail",
        note: "Dugoročni zakup",
      },
      {
        key: "metalac",
        tenant: "Metalac",
        address: "Cara Nikolaja 77, Vračar, Beograd",
        propertyType: "retail",
        note: "Dugoročni zakup",
      },
      {
        key: "premium-pet",
        tenant: "Premium Pet",
        address: "Savski Venac (u blizini Pink-a), Beograd",
        propertyType: "retail",
        note: "Dugoročni zakup",
      },
      {
        key: "victory-60",
        tenant: "Dostupno za zakup / prodaju",
        address: "Victory Gardens, Čukarica, Beograd",
        propertyType: "apartment",
        sizeM2: 60,
        note: "Poslovni apartman u modernom stambenom kompleksu",
      },
      {
        key: "maksima-101",
        tenant: "Dostupno za zakup / prodaju",
        address: "Maksima Gorkog 73, Vračar, Beograd",
        propertyType: "apartment",
        sizeM2: 101,
        note: "Poslovni apartman",
      },
      {
        key: "parking-bg",
        tenant: "Dostupno za zakup",
        address: "Beograd — više lokacija",
        propertyType: "parking",
        note: "Garažna parking mesta",
      },
    ],
    typeLabels: {
      retail: "Poslovni lokal",
      office: "Kancelarija",
      apartment: "Poslovni apartman",
      industrial: "Industrijsko zemljište",
      parking: "Garažno parking mesto",
      equipment: "Oprema",
      vehicle: "Vozilo",
    },
  },

  industrial: {
    eyebrow: "Industrijska zona Lazarevac",
    headline:
      "Oko 24.000 m² zemljišta sa 150 m fronta na Ibarskoj magistrali.",
    intro:
      "Parcele u industrijskoj zoni Lazarevca spremne za razvoj — logistički centri, proizvodni pogoni, skladišta. Nude se za zajedničku investiciju sa grupom ili za direktnu prodaju, sa kompletnom dokumentacijom za industrijsku i komercijalnu gradnju.",
    plots: [
      {
        key: "plot-1",
        label: "Parcela 1",
        sizeM2: 6700,
      },
      {
        key: "plot-2",
        label: "Parcela 2",
        sizeM2: 12300,
      },
      {
        key: "plot-dc",
        label: "Parcela sa distributivnim centrom",
        sizeM2: 5000,
        note: "Postojeći distributivni centar grupe",
      },
    ],
    // TODO(content): klijent da potvrdi tačan ukupan zbir kvadrata.
    totalSizeM2: 24000,
    ibarskaFrontageMeters: 150,
    infrastructure: [
      "Trafostanica",
      "Gradska voda",
      "Optički internet",
      "Dokumentacija za industrijsku i komercijalnu gradnju",
    ],
    ctas: [
      {
        label: "Pošaljite upit",
        href: "/sr/kontakt?subject=lazarevac-industrijska-zona",
        variant: "primary",
      },
    ],
    totalLabel: "Ukupno / na potvrdu",
    mapAriaLabel: "Mapa industrijske zone — u pripremi",
    mapTodoLabel: "TODO · mapa",
    frontageAnnotation: "150 M · IBARSKA MAGISTRALA",
  },

  planned: {
    eyebrow: "U razvoju",
    headline: "Projekti u pripremi.",
    items: [
      {
        key: "gornji-grad",
        title: "Mešovita zgrada — Lazarevac, Gornji Grad",
        location: "Lazarevac, Gornji Grad",
        description:
          "Planirana izgradnja višenamenskog komercijalno-stambenog objekta na jednoj od najatraktivnijih lokacija u gradu. Spratnost i bruto površina — u pripremi.",
        // TODO(content): potvrda statusa i veličine objekta.
        status: "U pripremi",
      },
      {
        key: "fruit-veg",
        title: "Veleprodaja svežeg voća i povrća",
        location: "Distributivni centar, Lazarevac",
        description:
          "Reorganizacija i proširenje distributivnog centra za lansiranje veleprodaje svežeg voća i povrća, u partnerstvu sa vodećim uvoznicima i proizvođačima u Srbiji.",
        // TODO(content): potvrda imena partnera za voće i povrće.
        status: "Planirano za H1 2026.",
      },
    ],
  },

  listings: {
    eyebrow: "Aktivne ponude",
    headline: "Slobodne jedinice u portfoliu.",
    intro:
      "Trenutno dostupno — za zakup, prodaju ili razmenu. Filtriranje po tipu i statusu. Za detaljne informacije o bilo kojoj jedinici, javite se preko kontakt forme.",
    items: [
      {
        key: "listing-victory-60",
        title: "Poslovni apartman 60 m², Victory Gardens",
        type: "apartment",
        status: "for-rent",
        location: "Čukarica, Beograd",
        sizeM2: 60,
        priceLabel: "Na upit",
        shortDescription:
          "Potpuno opremljen poslovni apartman u modernom stambeno-poslovnom kompleksu Victory Gardens.",
        imagePlaceholder: "Victory Gardens, fasada kompleksa",
      },
      {
        key: "listing-maksima-101",
        title: "Poslovni apartman 101 m², Maksima Gorkog 73",
        type: "apartment",
        status: "for-rent",
        location: "Vračar, Beograd",
        sizeM2: 101,
        priceLabel: "Na upit",
        shortDescription:
          "Prostrani poslovni apartman na Vračaru, idealan za advokatske kancelarije, konsultantske firme i boutique studije.",
        imagePlaceholder: "Maksima Gorkog 73, Vračar",
      },
      {
        key: "listing-lazarevac-plot-1",
        title: "Industrijska parcela 6.700 m², Lazarevac",
        type: "industrial",
        status: "for-sale",
        location: "Industrijska zona, Lazarevac",
        sizeM2: 6700,
        priceLabel: "Na upit",
        shortDescription:
          "Parcela sa kompletnom infrastrukturom (trafostanica, voda, optika). Pogodna za logističke i proizvodne pogone.",
        imagePlaceholder: "Industrijska zona, Lazarevac",
      },
      {
        key: "listing-lazarevac-plot-2",
        title: "Industrijska parcela 12.300 m², Lazarevac",
        type: "industrial",
        status: "for-sale",
        location: "Industrijska zona, Lazarevac",
        sizeM2: 12300,
        priceLabel: "Na upit",
        shortDescription:
          "Najveća slobodna parcela u portfoliu, sa frontom na Ibarskoj magistrali. Idealno za distributivne centre većeg formata.",
        imagePlaceholder: "Parcela 12.300 m², Lazarevac",
      },
      {
        key: "listing-parking-bg",
        title: "Garažna parking mesta, Beograd",
        type: "parking",
        status: "for-rent",
        location: "Više lokacija u Beogradu",
        priceLabel: "Od 80 €/mesec",
        shortDescription:
          "Portfolio zatvorenih garažnih mesta u više beogradskih opština. Dostupno za dugoročni zakup i prodaju.",
        imagePlaceholder: "Garaža u Beogradu",
      },
      {
        key: "listing-gastro-equip",
        title: "HoReCa gastro oprema — rasprodaja",
        type: "equipment",
        status: "for-sale",
        location: "Skladište Lazarevac",
        priceLabel: "Na upit",
        shortDescription:
          "Kompleti gastro opreme za kafiće i restorane — frižideri, rashlade, inventar. Spisak stavki dostupan na upit.",
        imagePlaceholder: "Gastro oprema, skladište",
      },
    ],
    filterToolbarAriaLabel: "Filteri ponuda",
    filterTypeLabel: "Tip",
    filterStatusLabel: "Status",
    filterAllLabel: "Sve",
    countTemplate: "{shown} od {total} jedinica",
    emptyText: "Nema ponuda koje odgovaraju trenutnom filteru.",
    emptyResetLabel: "Resetuj filtere",
    unitCtaLabel: "Upit →",
    photoTodoLabel: "TODO · fotografija",
    typeLabels: {
      retail: "Poslovni lokal",
      office: "Kancelarija",
      apartment: "Poslovni apartman",
      industrial: "Industrijsko zemljište",
      parking: "Parking mesto",
      equipment: "Oprema",
      vehicle: "Vozilo",
    },
    statusLabels: {
      "for-rent": "Za zakup",
      "for-sale": "Za prodaju",
      leased: "Izdato",
    },
  },

  investmentInterest: {
    eyebrow: "Investicioni apetit",
    headline: "Tražimo nove partnere i prilike.",
    body:
      "Grupa aktivno širi portfolio i otvorena je za konkretne predloge. Svaki predlog procenjuje naš konsultantski tim i na njega dobijate odgovor u jasno definisanom roku.",
    bullets: [
      "Kupovina poslovnih lokala u novoj gradnji — sa fokusom na lokacije pogodne za dugoročni zakup",
      "Zajedničko ulaganje u razvoj industrijske zone Lazarevac",
      "Dokapitalizacija pojedinih članica grupe Argos Emporio",
      "Prodaja ili razmena postojećih jedinica iz portfolia",
    ],
    cta: {
      label: "Predložite saradnju",
      href: "/sr/kontakt?subject=investicija",
      variant: "primary",
    },
  },
};
