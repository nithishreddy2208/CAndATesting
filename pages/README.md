# pages/

Page Object Model (POM) classes. **No page classes exist yet** — this folder only defines the
structure both developers will add classes into, mirroring the application's own module
boundaries (see root `CLAUDE.md` → "Folder Structure" / "Application Pages") so ownership is
obvious and unrelated changes don't touch the same file.

```
pages/
├─ base/            → BasePage.ts (add this FIRST — shared navigation/wait helpers every other
│                      page object extends)
├─ components/      → Shared component objects used across many pages: HeaderComponent,
│                      HeaderBlComponent, FooterComponent, ToastComponent, LoaderComponent
├─ home/            → HomePage
├─ auth/            → LoginPage, RegisterPage, ResetPasswordPage, PasswordUpdatePage, LoginErrorPage
├─ dashboard/        → DashboardPage + its edit-form and popup objects (NameEditForm, DobEditForm,
│                      EmailEditForm, PasswordEditForm, UnsubscribePopup, SubscribePopup,
│                      DeleteAccountPopup, SignoutPopup, EmailOtpPopup, PasswordOtpPopup)
├─ points/          → PointsPage
└─ vouchers/        → VouchersPage
```

## Conventions (apply once classes are added)

- **One class per file**, file named `<Name>Page.ts` (or `<Name>Popup.ts` / `<Name>Component.ts`
  for non-routed pieces), exporting a class of the same name.
- **Constructor takes `page: Page`** (from `@playwright/test`) and initializes all locators as
  `readonly` properties — never re-query a locator inside a method body.
- **Extend `BasePage`** (`pages/base/BasePage.ts`) for navigation (`goto()`), and reuse
  `utils/wait`, `utils/actions` for interactions instead of re-implementing them.
- **Page objects perform actions and expose locators — they do not assert.** Put `expect(...)`
  calls in the spec (or in `utils/assertions` if the assertion is generic enough to be shared).
  This keeps a page object usable for both "happy path" and "verify this is disabled" style specs.
- **Route-building goes through `constants/routes.constants.ts`** (`buildRoute`/`buildHashRoute`) —
  never hardcode a path string in a page object.
- **Shared popups used from multiple pages** (e.g. a T&C popup that appears on both Points and
  Vouchers) belong in `pages/components/`, not duplicated per feature folder.

## Ownership / merge-conflict avoidance

Each subfolder above is intended to be one developer's (or one PR's) area of work. Because no
`index.ts` barrel re-exports everything from one file, adding `pages/points/PointsPage.ts` and
`pages/vouchers/VouchersPage.ts` in parallel touches zero shared lines. Import page objects
directly by path from specs:

```ts
import { PointsPage } from '../../pages/points/PointsPage';
```
