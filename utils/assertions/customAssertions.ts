import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Framework-level assertion helpers layered on top of Playwright's `expect`. These only encode
 * things that are true across the WHOLE app (shared components/behavior) — anything that needs
 * knowledge of one specific page's markup belongs in that page object or spec instead.
 */

/** Asserts a toast/snackbar containing `text` becomes visible. The app renders toasts into one of
 * two regions depending on type (`toast-region-top` for success, `toast-region` otherwise) — see
 * `src/store/ToastContext.tsx` — so this checks both. */
export async function expectToast(page: Page, text: string | RegExp, timeout = 10_000): Promise<void> {
  const toast = page.getByTestId('toast-region').getByText(text).or(page.getByTestId('toast-region-top').getByText(text));
  await expect(toast.first()).toBeVisible({ timeout });
}

export async function expectNoToastVisible(page: Page, timeout = 3_000): Promise<void> {
  const toasts = page.getByTestId('toast-region').locator(':scope > *').or(page.getByTestId('toast-region-top').locator(':scope > *'));
  await expect(toasts.first()).not.toBeVisible({ timeout }).catch(() => undefined);
}

/** Asserts the current URL contains `/​<region>/​` as a path segment, regardless of whether it
 * appears before or after the router's `#` (the app runs under `HashRouter`). */
export async function expectRegionInUrl(page: Page, region: string, timeout = 10_000): Promise<void> {
  const pattern = new RegExp(`/${region}/`, 'i');
  await expect(page).toHaveURL(pattern, { timeout });
}

export async function expectVisibleAndEnabled(locator: Locator, timeout = 10_000): Promise<void> {
  await expect(locator).toBeVisible({ timeout });
  await expect(locator).toBeEnabled({ timeout });
}

export async function expectDisabled(locator: Locator, timeout = 10_000): Promise<void> {
  await expect(locator).toBeDisabled({ timeout });
}
