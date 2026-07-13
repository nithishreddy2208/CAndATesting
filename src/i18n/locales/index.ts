import { sk, type Translation } from './sk';
import { en } from './en';
import { sl } from './sl';
import { hr } from './hr';
import { hu } from './hu';
import { cs } from './cs';
import { pt } from './pt';
import { fr } from './fr';
import { ro } from './ro';

/**
 * Locale registry. Add new locales here, mapped by the `locale` key from
 * `regions.ts`. Each value must conform to the canonical `Translation` shape.
 */
export const LOCALES: Record<string, Translation> = {
  sk,
  en,
  sl,
  hr,
  hu,
  cs,
  pt,
  fr,
  ro,
};

export type { Translation } from './sk';
