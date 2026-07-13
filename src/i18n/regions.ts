/**
 * Region registry.
 *
 * Each region represents a market the app supports. Adding a new region is
 * a 2-step task:
 *   1) Add an entry below (code, label, locale + region-specific URLs).
 *   2) Create a matching locale file under `src/i18n/locales/<locale>.ts`
 *      (copy `sk.ts` as a starter and translate the values).
 *
 * The active region is derived from the URL (`/:region/...`). If the URL
 * region is unknown, the app falls back to `DEFAULT_REGION_CODE`.
 */

export type RegionCode = 'SK' | 'EN' | 'SI' | 'HR' | 'HU' | 'CZ' | 'PT' | 'LU' | 'RO';

export interface RegionConfig {
  /** Two-letter region code used in URLs (e.g. `/SK/home`). */
  code: RegionCode;
  /** Locale key matching a file under `src/i18n/locales/<locale>.ts`. */
  locale: string;
  /**
   * Human-readable country/market name (just the country, no code).
   * Used wherever we need the bare country name, e.g.
   * `country_of_residence` on the registration payload.
   */
  countryLabel: string;
  /**
   * Country + region code combined, shown in the footer.
   * Format: `"<Country> | <CODE>"` (e.g. `"Portugal | PT"`).
   */
  footerLabel: string;
  /** Long-form locale name (e.g. `Slovenčina`). Useful for switchers. */
  languageLabel: string;
  /** ISO BCP-47 tag, suitable for `<html lang>` and Intl APIs. */
  htmlLang: string;
  /** Currency ISO code for this region. */
  currency: string;
  /**
   * Region-specific outbound URLs (FAQ, T&C, privacy, etc.) that the marketing
   * site exposes per market. Adjust per region as needed.
   */
  urls: {
    faq: string;
    terms: string;
    privacy: string;
    moreInfo: string;
    shop: string;
    home: string;
  };
}

export const DEFAULT_REGION_CODE: RegionCode = 'SK';

export const REGIONS: Record<RegionCode, RegionConfig> = {
  SK: {
    code: 'SK',
    locale: 'sk',
    countryLabel: 'Slovensko',
    footerLabel: 'Slovensko | SK',
    languageLabel: 'Slovenčina',
    htmlLang: 'sk-SK',
    currency: 'EUR',
    urls: {
      faq: 'https://www.c-and-a.com/sk/sk/corporate/company/foryou/caste-otazky',
      terms: 'https://www.c-and-a.com/sk/sk/corporate/company/foryou/zmluvne-podmienky',
      privacy:
        'https://www.c-and-a.com/sk/sk/corporate/company/foryou/zasady-ochrany-osobnych-udajov',
      moreInfo: 'https://www.c-and-a.com/sk/sk/corporate/company/foryou',
      shop: 'https://www.c-and-a.com/eu/en/shop',
      home: 'https://www.c-a.com',
    },
  },
  EN: {
    code: 'EN',
    locale: 'en',
    countryLabel: 'International',
    footerLabel: 'International | EN',
    languageLabel: 'English',
    htmlLang: 'en',
    currency: 'EUR',
    urls: {
      faq: 'https://www.c-and-a.com/eu/en/corporate/company/foryou/faq',
      terms: 'https://www.c-and-a.com/eu/en/corporate/company/foryou/terms',
      privacy: 'https://www.c-and-a.com/eu/en/corporate/company/foryou/privacy-policy',
      moreInfo: 'https://www.c-and-a.com/eu/en/corporate/company/foryou',
      shop: 'https://www.c-and-a.com/eu/en/shop',
      home: 'https://www.c-a.com',
    },
  },
  SI: {
    code: 'SI',
    locale: 'sl',
    countryLabel: 'Slovenija',
    footerLabel: 'Slovenija | SI',
    languageLabel: 'Slovenščina',
    htmlLang: 'sl-SI',
    currency: 'EUR',
    urls: {
      faq: 'https://www.c-and-a.com/si/sl/corporate/company/foryou/pogosta-vprasanja',
      terms: 'https://www.c-and-a.com/si/sl/corporate/company/foryou/pravila-in-pogoji',
      privacy: 'https://www.c-and-a.com/si/sl/corporate/company/foryou/pravilnik-o-zasebnosti',
      moreInfo: 'https://www.c-and-a.com/si/sl/corporate/company/foryou',
      shop: 'https://www.c-and-a.com/eu/en/shop',
      home: 'https://www.c-a.com',
    },
  },
  HR: {
    code: 'HR',
    locale: 'hr',
    countryLabel: 'Hrvatska',
    footerLabel: 'Hrvatska | HR',
    languageLabel: 'Hrvatski',
    htmlLang: 'hr-HR',
    currency: 'EUR',
    urls: {
      faq: 'https://www.c-and-a.com/hr/hr/corporate/company/foryou/najcesce-postavljana-pitanja',
      terms: 'https://www.c-and-a.com/hr/hr/corporate/company/foryou/uvjeti-i-odredbe',
      privacy:
        'https://www.c-and-a.com/hr/hr/corporate/company/foryou/pravilnik-o-zastiti-privatnosti',
      moreInfo: 'https://www.c-and-a.com/hr/hr/corporate/company/foryou',
      shop: 'https://www.c-and-a.com/eu/en/shop',
      home: 'https://www.c-a.com',
    },
  },
  HU: {
    code: 'HU',
    locale: 'hu',
    countryLabel: 'Magyarország',
    footerLabel: 'Magyarország | HU',
    languageLabel: 'Magyar',
    htmlLang: 'hu-HU',
    currency: 'HUF',
    urls: {
      faq: 'https://www.c-and-a.com/hu/hu/corporate/company/foryou/gyakori-kerdesek',
      terms:
        'https://www.c-and-a.com/hu/hu/corporate/company/foryou/torzsvasarloi-szabalyzat',
      privacy: 'https://www.c-and-a.com/hu/hu/corporate/company/foryou/adatvedelem',
      moreInfo: 'https://www.c-and-a.com/hu/hu/corporate/company/foryou',
      shop: 'https://www.c-and-a.com/eu/en/shop',
      home: 'https://www.c-a.com',
    },
  },
  CZ: {
    code: 'CZ',
    locale: 'cs',
    countryLabel: 'Česká republika',
    footerLabel: 'Česká republika | CZ',
    languageLabel: 'Čeština',
    htmlLang: 'cs-CZ',
    currency: 'CZK',
    urls: {
      faq: 'https://www.c-and-a.com/eu/cz/shop/foryou#faq',
      terms: 'https://www.c-and-a.com/eu/cz/shop/foryou#termsconditions',
      privacy: 'https://www.c-and-a.com/eu/cz/shop/foryou#privacy',
      moreInfo: 'https://www.c-and-a.com/eu/cz/shop/foryou',
      shop: 'https://www.c-and-a.com/eu/cz/shop',
      home: 'https://www.c-a.com',
    },
  },
  PT: {
    code: 'PT',
    locale: 'pt',
    countryLabel: 'Portugal',
    footerLabel: 'Portugal | PT',
    languageLabel: 'Português',
    htmlLang: 'pt-PT',
    currency: 'EUR',
    urls: {
      faq: 'https://www.c-and-a.com/pt/pt/corporate/company/foryou/perguntas-frequentes',
      terms: 'https://www.c-and-a.com/pt/pt/corporate/company/foryou/termos-e-condicoes',
      privacy:
        'https://www.c-and-a.com/pt/pt/corporate/company/foryou/politica-de-privacidade',
      moreInfo: 'https://www.c-and-a.com/pt/pt/corporate/company/foryou',
      shop: 'https://www.c-and-a.com/eu/en/shop',
      home: 'https://www.c-a.com',
    },
  },
  LU: {
    code: 'LU',
    locale: 'fr',
    countryLabel: 'Luxembourg',
    footerLabel: 'Luxembourg | FR',
    languageLabel: 'Français',
    htmlLang: 'fr-LU',
    currency: 'EUR',
    urls: {
      faq: 'https://www.c-and-a.com/lu/fr/corporate/company/foryou/foire-aux-questions',
      terms:
        'https://www.c-and-a.com/lu/fr/corporate/company/foryou/conditions-generales',
      privacy:
        'https://www.c-and-a.com/lu/fr/corporate/company/foryou/politique-de-confidentialite',
      moreInfo: 'https://www.c-and-a.com/lu/fr/corporate/company/foryou',
      shop: 'https://www.c-and-a.com/stores/lu-fr/index.html',
      home: 'https://www.c-a.com',
    },
  },
  RO: {
    code: 'RO',
    locale: 'ro',
    countryLabel: 'Romania',
    footerLabel: 'Romania | RO',
    languageLabel: 'Română',
    htmlLang: 'ro-RO',
    currency: 'RON',
    urls: {
      faq: 'https://www.c-and-a.com/eu/ro/shop/foryou#faq',
      terms: 'https://www.c-and-a.com/eu/ro/shop/foryou#termsconditions',
      privacy: 'https://www.c-and-a.com/eu/ro/shop/foryou#privacy',
      moreInfo: 'https://www.c-and-a.com/eu/ro/shop/foryou',
      shop: 'https://www.c-and-a.com/eu/ro/shop',
      home: 'https://www.c-a.com',
    },
  },
};

export const REGION_CODES = Object.keys(REGIONS) as RegionCode[];

export function isRegionCode(value: string | undefined | null): value is RegionCode {
  if (!value) return false;
  return REGION_CODES.includes(value.toUpperCase() as RegionCode);
}

export function normalizeRegionCode(value: string | undefined | null): RegionCode {
  return isRegionCode(value) ? (value.toUpperCase() as RegionCode) : DEFAULT_REGION_CODE;
}
