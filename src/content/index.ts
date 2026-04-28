import { home as homeSr } from "./sr/home";
import { realEstate as realEstateSr } from "./sr/realEstate";
import { shared as sharedSr } from "./sr/shared";
import {
  mpvpStub as mpvpStubSr,
  horecaStub as horecaStubSr,
  impexStub as impexStubSr,
  kontaktStub as kontaktStubSr,
} from "./sr/stubs";

import { home as homeEn } from "./en/home";
import { realEstate as realEstateEn } from "./en/realEstate";
import { shared as sharedEn } from "./en/shared";
import {
  mpvpStub as mpvpStubEn,
  horecaStub as horecaStubEn,
  impexStub as impexStubEn,
  kontaktStub as kontaktStubEn,
} from "./en/stubs";

import type { Locale } from "@/lib/utils";
import type {
  HomeContent,
  RealEstateContent,
  SharedContent,
  StubPageContent,
} from "./types";

interface LocaleBundle {
  home: HomeContent;
  realEstate: RealEstateContent;
  shared: SharedContent;
  stubs: {
    mpvp: StubPageContent;
    horeca: StubPageContent;
    impex: StubPageContent;
    kontakt: StubPageContent;
  };
}

const bundles: Record<Locale, LocaleBundle> = {
  sr: {
    home: homeSr,
    realEstate: realEstateSr,
    shared: sharedSr,
    stubs: {
      mpvp: mpvpStubSr,
      horeca: horecaStubSr,
      impex: impexStubSr,
      kontakt: kontaktStubSr,
    },
  },
  en: {
    home: homeEn,
    realEstate: realEstateEn,
    shared: sharedEn,
    stubs: {
      mpvp: mpvpStubEn,
      horeca: horecaStubEn,
      impex: impexStubEn,
      kontakt: kontaktStubEn,
    },
  },
};

export function getContent(locale: Locale): LocaleBundle {
  return bundles[locale];
}
