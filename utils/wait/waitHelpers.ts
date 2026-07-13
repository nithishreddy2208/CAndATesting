import type { Page } from '@playwright/test';
import { TIMEOUTS } from '../../constants/timeouts.constants';

/**
 * Wait helpers for cross-cutting UI infrastructure shared by every page (the global loader, the
 * lazy-route fallback). Page-specific "wait until this coupon card renders" helpers belong on the
 * relevant page object, not here.
 */

/** The app renders a full-screen overlay with `data-testid="global-loader"` (see
 * `src/components/Loader.tsx`) for as long as any HTTP request is in flight. Waiting for it to
 * disappear avoids racing UI assertions against pending network activity. */
export async function waitForGlobalLoaderToDisappear(page: Page, timeout = TIMEOUTS.GLOBAL_LOADER): Promise<void> {
  await page
    .getByTestId('global-loader')
    .waitFor({ state: 'hidden', timeout })
    .catch(() => undefined);
}

/** The lazy-loaded route fallback renders `data-testid="route-loading"` (see
 * `src/routes/AppRoutes.tsx`) while a code-split page chunk is still loading. */
export async function waitForRouteChunkToLoad(page: Page, timeout = TIMEOUTS.NAVIGATION): Promise<void> {
  await page
    .getByTestId('route-loading')
    .waitFor({ state: 'detached', timeout })
    .catch(() => undefined);
}

export async function waitForNetworkIdle(page: Page, timeout = TIMEOUTS.ACTION): Promise<void> {
  await page.waitForLoadState('networkidle', { timeout });
}

export async function waitForUrlPattern(page: Page, pattern: RegExp, timeout = TIMEOUTS.NAVIGATION): Promise<void> {
  await page.waitForURL(pattern, { timeout });
}
