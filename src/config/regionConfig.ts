/**
 * Per-region implementation config.
 *
 * Anything that varies between markets but is *not* a secret (so it doesn't
 * belong in `.env`) lives here. The shape is keyed by `RegionCode`, mirroring
 * the registry in `src/i18n/regions.ts`, so each market has exactly one entry
 * and `getRegionConfig()` can resolve any URL like `/SK/...` to its settings.
 *
 * Add a new field by extending `RegionImplementationConfig` and filling it in
 * for every region below. Add a new region by adding an entry alongside `SK`,
 * `EN`, `SI`, `HR`, and `HU`.
 */

import { DEFAULT_REGION_CODE, type RegionCode } from '../i18n/regions';

/** Social-login providers we can render in `SocialLoginButtons`. */
export type SocialProviderKey =
  | 'showFacebook'
  | 'showApple'
  | 'showGoogle'
  | 'showInstagram'
  | 'showX'
  | 'showTiktok';

export type SocialVisibility = Record<SocialProviderKey, boolean>;

export interface RegionImplementationConfig {
  /** Which social-login buttons to render for this region. */
  social: SocialVisibility;
}

const NO_SOCIAL: SocialVisibility = {
  showFacebook: false,
  showApple: false,
  showGoogle: false,
  showInstagram: false,
  showX: false,
  showTiktok: false,
};

export const REGION_CONFIG: Record<RegionCode, RegionImplementationConfig> = {
  SK: {
    social: {
      ...NO_SOCIAL,
      showFacebook: true,
    },
  },
  EN: {
    social: { ...NO_SOCIAL },
  },
  SI: {
    social: { ...NO_SOCIAL },
  },
  HR: {
    social: { ...NO_SOCIAL },
  },
  HU: {
    social: { ...NO_SOCIAL },
  },
  CZ: {
    social: { ...NO_SOCIAL },
  },
  PT: {
    social: { ...NO_SOCIAL },
  },
  LU: {
    social: { ...NO_SOCIAL },
  },
  RO: {
    social: { ...NO_SOCIAL },
  },
};

/**
 * Looks up the implementation config for a region code (case-insensitive).
 * Falls back to `DEFAULT_REGION_CODE` so a stray/malformed code in the URL
 * still renders a sane UI rather than throwing.
 */
export function getRegionConfig(code: string | undefined | null): RegionImplementationConfig {
  if (code) {
    const upper = code.toUpperCase() as RegionCode;
    if (upper in REGION_CONFIG) return REGION_CONFIG[upper];
  }
  return REGION_CONFIG[DEFAULT_REGION_CODE];
}

/** Convenience accessor for the social visibility map. */
export function getSocialVisibility(code: string | undefined | null): SocialVisibility {
  return getRegionConfig(code).social;
}
