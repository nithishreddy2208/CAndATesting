export {
  RegionProvider,
  useRegion,
  useT,
  type TranslationKey,
} from './RegionContext';
export { useRegionNavigate, prefixWithRegion } from './useRegionNavigate';
export { renderWithPlaceholders } from './renderWithPlaceholders';
export {
  REGIONS,
  REGION_CODES,
  DEFAULT_REGION_CODE,
  isRegionCode,
  normalizeRegionCode,
  type RegionCode,
  type RegionConfig,
} from './regions';
export type { Translation } from './locales';
