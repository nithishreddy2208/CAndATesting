import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from 'react';
import { useParams } from 'react-router-dom';
import { LOCALES, type Translation } from './locales';
import {
  DEFAULT_REGION_CODE,
  REGIONS,
  type RegionCode,
  type RegionConfig,
  isRegionCode,
  normalizeRegionCode,
} from './regions';

interface RegionContextValue {
  region: RegionConfig;
  translations: Translation;
  /** Translate a dot-path key, e.g. `t('login.emailLabel')`. */
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
}

const RegionContext = createContext<RegionContextValue | null>(null);

/**
 * Recursive dot-path keys derived from the canonical `Translation` shape, so
 * `t('home.benefits.welcomeDiscount')` is type-checked at compile time.
 */
type DotPaths<T, Prefix extends string = ''> = {
  [K in keyof T & string]: T[K] extends string
    ? `${Prefix}${K}`
    : DotPaths<T[K], `${Prefix}${K}.`>;
}[keyof T & string];

export type TranslationKey = DotPaths<Translation>;

function resolvePath(obj: unknown, path: string): string {
  const segments = path.split('.');
  let cursor: unknown = obj;
  for (const segment of segments) {
    if (cursor && typeof cursor === 'object' && segment in (cursor as object)) {
      cursor = (cursor as Record<string, unknown>)[segment];
    } else {
      return path;
    }
  }
  return typeof cursor === 'string' ? cursor : path;
}

function interpolate(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, name: string) =>
    name in vars ? String(vars[name]) : `{${name}}`
  );
}

interface ProviderProps {
  /** Optional override; otherwise the region is read from the `:region` URL param. */
  forceRegion?: RegionCode;
  children: ReactNode;
}

export function RegionProvider({ forceRegion, children }: ProviderProps) {
  const params = useParams<{ region?: string }>();
  const code: RegionCode = forceRegion ?? normalizeRegionCode(params.region);
  const region = REGIONS[code];

  const translations = LOCALES[region.locale] ?? LOCALES[REGIONS[DEFAULT_REGION_CODE].locale];

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = region.htmlLang;
    }
  }, [region.htmlLang]);

  const value = useMemo<RegionContextValue>(() => {
    const t = (key: TranslationKey, vars?: Record<string, string | number>) =>
      interpolate(resolvePath(translations, key), vars);
    return { region, translations, t };
  }, [region, translations]);

  return <RegionContext.Provider value={value}>{children}</RegionContext.Provider>;
}

export function useRegion(): RegionContextValue {
  const ctx = useContext(RegionContext);
  if (!ctx) {
    throw new Error('useRegion must be used inside <RegionProvider>');
  }
  return ctx;
}

/** Convenience hook returning just the translation function. */
export function useT() {
  return useRegion().t;
}

export { isRegionCode };
