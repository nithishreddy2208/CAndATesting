import { useCallback } from 'react';
import { useNavigate, type NavigateOptions, type To } from 'react-router-dom';
import { useRegion } from './RegionContext';
import { isRegionCode } from './regions';

/**
 * Drop-in replacement for `useNavigate` that automatically prefixes absolute
 * paths with the active region code (e.g. `navigate('/login')` becomes
 * `navigate('/SK/login')`).
 *
 * Behaviour:
 *  - Numeric values (history delta) pass through unchanged.
 *  - Relative paths and external URLs are left alone.
 *  - Absolute paths that already start with a known region code are left alone.
 */
export function useRegionNavigate() {
  const rrNavigate = useNavigate();
  const { region } = useRegion();

  return useCallback(
    (to: To | number, options?: NavigateOptions) => {
      if (typeof to === 'number') {
        rrNavigate(to);
        return;
      }
      rrNavigate(prefixWithRegion(to, region.code), options);
    },
    [rrNavigate, region.code]
  );
}

/** Returns a path with the region code prepended when needed. Pure helper. */
export function prefixWithRegion(to: To, regionCode: string): To {
  if (typeof to === 'string') {
    return prefixString(to, regionCode);
  }
  if (to.pathname) {
    return { ...to, pathname: prefixString(to.pathname, regionCode) };
  }
  return to;
}

function prefixString(path: string, regionCode: string): string {
  if (!path.startsWith('/')) return path;
  const [, first] = path.split('/');
  if (isRegionCode(first)) return path;
  return `/${regionCode}${path}`;
}
