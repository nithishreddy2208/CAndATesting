import type { Locator, Page } from '@playwright/test';

/**
 * Generic, reusable UI actions with no application-specific selectors baked in. Page objects
 * should compose these instead of each re-implementing the same low-level interaction pattern —
 * that consistency is what keeps two developers' page objects behaving the same way.
 */

export async function fillAndBlur(locator: Locator, value: string): Promise<void> {
  await locator.fill(value);
  await locator.blur();
}

/** Types character-by-character (unlike `.fill()`, which sets the value directly and fires only a
 * single `input`/`change` event). Use this when a field's behavior depends on real keystrokes —
 * e.g. the app's password fields block the space KEY at `onKeyDown`, so a `.fill()` with a space
 * would incorrectly "succeed" where a real user's keystroke would not. */
export async function typeSlowly(locator: Locator, value: string, delayMs = 30): Promise<void> {
  await locator.click();
  await locator.pressSequentially(value, { delay: delayMs });
}

export async function selectRadioByValue(page: Page, groupSelector: string, value: string): Promise<void> {
  await page.locator(`${groupSelector} input[type="radio"][value="${value}"]`).check();
}

export async function toggleCheckbox(locator: Locator, checked: boolean): Promise<void> {
  if ((await locator.isChecked()) !== checked) {
    await locator.click();
  }
}

export async function clickAndWaitForUrl(page: Page, locator: Locator, pattern: RegExp): Promise<void> {
  await Promise.all([page.waitForURL(pattern), locator.click()]);
}

/** Closes a popup/modal via its close control if it is currently visible; no-ops otherwise. Use
 * for cleanup between steps instead of assuming a particular popup is always open. */
export async function dismissIfVisible(locator: Locator): Promise<void> {
  if (await locator.isVisible().catch(() => false)) {
    await locator.click();
  }
}
