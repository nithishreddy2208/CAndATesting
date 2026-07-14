import type { Page } from '@playwright/test';

/** The DOB edit sub-view — a single native `<input type="date">`, max = 18 years before today
 * (CLAUDE.md §8.5). */
export class DobEditForm {
  readonly dobInput = this.page.getByLabel('My date of birth');
  readonly saveButton = this.page.getByRole('button', { name: 'Save' });
  readonly closeButton = this.page.locator('.update-section-div .header-section img');

  constructor(private readonly page: Page) {}

  /** `value` must be `YYYY-MM-DD` to match the native date input's expected format. */
  async fillDob(value: string): Promise<void> {
    await this.dobInput.fill(value);
  }

  async save(): Promise<void> {
    await this.saveButton.click();
  }

  async close(): Promise<void> {
    await this.closeButton.click();
  }
}
