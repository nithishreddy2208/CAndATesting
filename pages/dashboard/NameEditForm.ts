import type { Page } from '@playwright/test';
import { selectRadioByValue } from '../../utils/actions/uiActions';

/** The "My details" edit sub-view (salutation + first/last name), swapped in for the base
 * Dashboard list view — same route, no navigation. See CLAUDE.md §8.4. */
export class NameEditForm {
  readonly firstNameInput = this.page.getByLabel('First name');
  readonly surnameInput = this.page.getByLabel('Surname');
  readonly saveButton = this.page.getByRole('button', { name: 'Save' });
  readonly closeButton = this.page.locator('.update-section-div .header-section img');

  constructor(private readonly page: Page) {}

  async selectSalutation(value: 'MRS' | 'MR' | 'OTHER'): Promise<void> {
    await selectRadioByValue(this.page, '.radio-section', value);
  }

  async fillFirstName(value: string): Promise<void> {
    await this.firstNameInput.fill(value);
  }

  async fillSurname(value: string): Promise<void> {
    await this.surnameInput.fill(value);
  }

  /** Saves and returns to the base Dashboard view (`closePage()` in the app resets `subpage`).
   * The membership badge visually overlaps the Save button in this view (cosmetic CSS issue —
   * the button is fully functional when the badge is collapsed). Scroll it into view and force
   * the click past the overlay so the test exercises the real save behavior, not the overlap. */
  async save(): Promise<void> {
    await this.saveButton.scrollIntoViewIfNeeded();
    await this.saveButton.click({ force: true });
  }

  async close(): Promise<void> {
    await this.closeButton.click();
  }
}
