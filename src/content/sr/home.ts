import type { Brand, HomeContent } from "../types";

// Distributerski brendovi — redosled odražava prepoznatljivost u Srbiji.
// TODO(asset): zameniti jpg izvore sa press-kit SVG-ovima za svaki brend.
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
  // Absolute paths (`/...`) and full URLs (`http(s)://...`) pass through
  // unchanged; bare filenames fall back to the legacy hosted location while
  // we migrate logos to local press-kit assets.
  logoUrl:
    file.startsWith("/") || file.startsWith("http") ? file : `${BRAND_BASE}/${file}`,
  width: size[0],
  height: size[1],
  sinceYears,
});

export const home: HomeContent = {
  meta: {
    title: "Argos Emporio Group — Od 1993.",
    description:
      "Holding kompanija sa 33 godine tradicije. Ovlašćeni distributer vodećih brendova preko 25 godina, član Ekonomsko-trgovinske sekcije Ambasade Grčke u Beogradu.",
  },

  hero: {
    eyebrow: "Od 1993.",
    // Namerno dvodelan headline: pojam "argosa" — trgovačke kuće — i
    // konkretno saopštenje ko smo i šta radimo.
    headline: "Trgovačka kuća sa 33 godine kontinuiteta.",
    subhead:
      "Argos Emporio Group posluje iz Lazarevca kao holding sa četiri aktivna pravca — maloprodaja i veleprodaja, HoReCa, nekretnine i uvoz. Srpsko-grčki poslovni most, utemeljen 1993. godine.",
    ctas: [
      {
        label: "Upoznajte grupu",
        href: "#divizije",
        variant: "primary",
      },
      {
        label: "Razgovarajmo",
        href: "/sr/kontakt",
        variant: "secondary",
      },
    ],
    aside: {
      ariaLabel: "Kontekst",
      items: [
        { label: "Sedište", value: "Lazarevac, 25 km od Beograda" },
        {
          label: "Poreklo imena",
          value: "Argos Orestiko, Kastorijska oblast, severna Grčka.",
        },
        {
          label: "Pravac",
          value: "Maloprodaja i veleprodaja, HoReCa, nekretnine, uvoz.",
        },
      ],
    },
    backdrop: {
      src: "/headquarters-lazarevac.jpg",
      alt: "Sedište Argos Emporio Grupe u Lazarevcu pri zalasku sunca — fasada sa natpisom ARGOS EMPORIO Group",
      caption: "Sedište · Lazarevac",
    },
  },

  trustBar: {
    items: [
      { label: "Član Ekonomsko-trgovinske sekcije Ambasade Grčke" },
      { label: "Ovlašćeni distributer preko 25 godina" },
      { label: "Članica Argos Emporio Grupe od 1993." },
    ],
  },

  brandsLabel: "Ekskluzivna distributerska saradnja",
  brandsSubline:
    "Preko 25 godina neprekidne saradnje sa vodećim brendovima pića, FMCG i kozmetike.",
  brands: [
    brand("coca-cola", "Coca-Cola HBC", "argos-brendovi-coca-cola.jpg", [320, 160], 25),
    brand("heineken", "Heineken", "argos-brendovi-heineken.jpg", [320, 160]),
    brand("pepsi", "PepsiCo", "argos-brendovi-pepsi.jpg", [320, 160]),
    brand("carlsberg", "Carlsberg", "argos-brendovi-carlsberg.jpg", [320, 160]),
    brand("pernod", "Pernod Ricard", "/brands/pernod-ricard.svg", [2500, 2500]),
    brand("diageo", "Diageo", "/brands/diageo.png", [1280, 669]),
    brand("henkel", "Henkel", "argos-brendovi-henkel.jpg", [320, 160]),
    brand("knjaz", "Knjaz Miloš", "argos-brendovi-knjaz-milos.jpg", [320, 160]),
    brand("nectar", "Nectar", "argos-brendovi-nectar.jpg", [320, 160]),
    brand("ballantines", "Ballantine's", "argos-brendovi-ballantines.jpg", [320, 160]),
    brand("apatinska", "Apatinska pivara (Molson Coors)", "/brands/apatinska-pivara.jpg", [560, 391]),
    brand("doncafe", "Doncafe", "argos-brendovi-doncafe.jpg", [320, 160]),
    brand("bambi", "Bambi", "argos-brendovi-bambi.jpg", [320, 160]),
    brand("bip", "BIP", "argos-brendovi-bip.jpg", [320, 160]),
  ],

  stats: {
    eyebrow: "Rezime",
    headline: "Obim i kontinuitet, u brojkama.",
    footnote:
      "Figure bez poenti. Neke su zaokružene, neke na potvrdu klijenta; sve odražavaju tekući obim grupe.",
    provisionalPrefix: "U potvrdi · ",
    items: [
      {
        value: 33,
        suffix: "",
        label: "godine neprekidnog rada",
      },
      {
        value: 700,
        prefix: "~",
        label: "klijenata u veleprodajnoj mreži",
        // Brief §3.1 navodi ~700 kupaca — zadržavamo aproksimaciju.
        provisional: true,
      },
      {
        value: 11,
        label: "maloprodajnih objekata u Srbiji",
      },
      {
        value: 24000,
        prefix: "~",
        suffix: " m²",
        label: "poslovnog prostora u vlasništvu",
        // TODO(content): klijent da potvrdi tačan zbir m² iz §3.3.
        provisional: true,
      },
    ],
  },

  divisions: {
    eyebrow: "Divizije",
    headline: "Četiri aktivna pravca plus uvoz na čekanju.",
    intro:
      "Grupa posluje kroz divizije koje dele zajedničku logistiku, finansijsku disciplinu i 33-godišnju reputaciju — a razlikuju se po tržištu na kojem svaka nastupa.",
    standbyLabel: "Na čekanju",
    discoverLabel: "Otkrij",
    photoTodoLabel: "TODO · fotografija",
    items: [
      {
        key: "mpvp",
        slug: "maloprodaja-veleprodaja",
        name: "Maloprodaja & Veleprodaja",
        tagline: "Distribucija pića i FMCG kroz sopstvenu mrežu.",
        description:
          "Šest supermarketa, pet drinkstore objekata i veleprodajni centar u Lazarevcu. Ovlašćeni distributer preko 25 godina za Coca-Cola HBC, Carlsberg, Pernod Ricard, Diageo, Heineken, PepsiCo i druge.",
        status: "active",
        image: {
          src: "/mpvp-retail.png",
          alt: "Porodica u kupovini u Argos supermarketu — kolica puna namirnica",
          width: 1122,
          height: 1402,
        },
        imagePlaceholder: {
          caption: "Maloprodajni objekat Argos",
          tone: "warm",
        },
      },
      {
        key: "horeca",
        slug: "horeca",
        name: "HoReCa Master",
        tagline: "33 godine iskustva u ugostiteljskom sektoru.",
        description:
          "Kompletna ponuda za hotele, restorane i kafiće — pića, sveže voće i povrće, hemija, papirna galanterija, gastro oprema i led u svim formatima. U sklopu grupe posluje Ruta Concept Wine Bar.",
        status: "active",
        image: {
          src: "/horeca-delivery.png",
          alt: "Argos HoReCa kurir u uniformi sa paketom u ugostiteljskom objektu",
          width: 1122,
          height: 1402,
        },
        imagePlaceholder: {
          caption: "HoReCa dostava u objekat klijenta",
          tone: "warm",
        },
      },
      {
        key: "realEstate",
        slug: "real-estate",
        name: "Nekretnine",
        tagline: "Zakupci institucionalnog kalibra i 24.000 m² zemljišta.",
        description:
          "Portfolio poslovnih prostora u Beogradu sa dugoročnim zakupcima (Raiffeisen, NLB Komercijalna, MTS, Metalac), plus ~24.000 m² u industrijskoj zoni Lazarevca sa 150 m fronta na Ibarskoj magistrali.",
        status: "active",
        image: {
          src: "/nekretnine.png",
          alt: "Hodnik moderne poslovne zgrade — staklene pregrade kancelarija sa jedne strane i lift sa druge",
          width: 1448,
          height: 1086,
          objectPosition: "center",
        },
        imagePlaceholder: {
          caption: "Poslovni prostor u portfoliu, Beograd",
          tone: "cool",
        },
      },
      {
        key: "impex",
        slug: "impex",
        name: "ImpEx",
        tagline: "Na čekanju — otvoreni za nove prilike.",
        description:
          "Istorijski nosioci uvoza za Balconi (Italija), Disney konditorske licence i MG Distillery (Španija). Aktivnosti privremeno pauzirane odlukom uprave; uvoz i izvoz ostaju u fokusu za prave prilike.",
        status: "standby",
        image: {
          src: "/impex-globe.png",
          alt: "Stakleni globus na poslovnom stolu sa mapom sveta u pozadini — simbol uvozno-izvoznog poslovanja",
          width: 1122,
          height: 1402,
        },
        imagePlaceholder: {
          caption: "Globalni poslovni domet",
          tone: "cool",
        },
      },
    ],
  },

  originStory: {
    eyebrow: "Poreklo imena",
    pullQuote: {
      text: `Ime „Argos” dolazi iz Argos Orestikona, grada u kastorijskoj oblasti severne Grčke — odakle vuče srpsko-grčko nasleđe osnivača.`,
      attribution: "O nazivu",
    },
    body: [
      "Argos Emporio Group osnovana je 1993. godine u Lazarevcu. Od prvog dana, kompanija je vođena sa dve ideje koje se prepliću — precizna trgovina po modelu mediteranske trgovačke kuće, i dugoročni ugovori sa stranim partnerima koji u Srbiji traže pouzdanog posrednika.",
      "Srpsko-grčka dimenzija nije dekorativna. Vlasnik je srpsko-grčkog porekla, a naše poslovanje neprekidno se oslanja na mrežu poslovnih kontakata izgrađenu između dve zemlje tokom protekle tri decenije.",
    ],
    membership:
      "Argos je član Ekonomsko-trgovinske sekcije Ambasade Grčke u Beogradu, tela koje podstiče grčko-srpsku investicionu, trgovinsku i poslovnu saradnju.",
    membershipLabel: "Članstvo",
  },

  investment: {
    eyebrow: "Investicioni apetit",
    headline: "Pravci u kojima grupa aktivno širi kapital.",
    intro:
      "Otvoreni smo za saradnju u četiri jasno definisana pravca. Predlozi se razmatraju u konsultantskom timu grupe.",
    priorities: [
      {
        key: "retail",
        title: "Širenje maloprodajne mreže",
        description:
          "Otvaranje novih drinkstore objekata po beogradskim opštinama i u regionu, počev od 2026. godine. Otvoreni smo i za preuzimanje postojećih maloprodaja uz procenu vrednosti.",
      },
      {
        key: "products",
        title: "Novi proizvodi za srpsko tržište",
        description:
          "Iz uvoznog i izvoznog pravca — tražimo zanimljive proizvode koji mogu da se nadograde na naš distributivni kapacitet i postojeću mrežu kupaca u HoReCa i FMCG sektoru.",
      },
      {
        key: "realEstate",
        title: "Nekretnine u novoj gradnji",
        description:
          "Interesuje nas kupovina poslovnih lokala u novim razvojnim projektima, sa naglaskom na lokacije koje obezbeđuju stabilan dugoročni zakup.",
      },
      {
        key: "recap",
        title: "Dokapitalizacija članica grupe",
        description:
          "Otvoreni smo za strateške partnere koji bi učestvovali u dokapitalizaciji pojedinih kompanija u sastavu grupe kada to odgovara zajedničkim ciljevima.",
      },
    ],
  },

  contactCta: {
    eyebrow: "Razgovarajmo",
    headline: "Ako poslujete u nekoj od naših oblasti — javite se.",
    body:
      "Suplajeri, zakupci, ulagači, i partneri iz HoReCa sektora — svi imaju direktnu liniju do naše kancelarije u Lazarevcu.",
    cta: {
      label: "Otvorite kontakt",
      href: "/sr/kontakt",
      variant: "primary",
    },
  },
};
