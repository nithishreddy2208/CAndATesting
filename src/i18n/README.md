# i18n / region system

A small, self-contained internationalisation layer that drives **per-region
copy** (labels, placeholders, button text, error messages, document titles)
**and** per-region external URLs (FAQ, T&C, privacy, shop, …) from a single
config.

The active region is detected from the **first segment of the URL**, e.g.

| URL                              | Region | Locale file        |
|----------------------------------|--------|--------------------|
| `https://app/#/SK/home`          | `SK`   | `locales/sk.ts`    |
| `https://app/#/EN/login`         | `EN`   | `locales/en.ts`    |
| `https://app/#/SI/home`          | `SI`   | `locales/sl.ts`    |
| `https://app/#/`                 | →      | redirects to `/SK/home` |
| `https://app/#/XX/anything`      | →      | redirects to `/SK/anything` (unknown region) |

`SK` is the default region (`DEFAULT_REGION_CODE` in `regions.ts`).

---

## File layout

```
src/i18n/
  regions.ts           # region registry: codes, locales, currency, URLs
  locales/
    sk.ts              # Slovak strings (canonical shape)
    en.ts              # English strings
    sl.ts              # Slovenian strings (SI region)
    index.ts           # locale registry { sk, en, sl, ... }
  RegionContext.tsx    # <RegionProvider>, useRegion(), useT()
  useRegionNavigate.ts # region-aware drop-in for useNavigate()
  index.ts             # public barrel
```

Routing is wired in `src/routes/AppRoutes.tsx`: every route lives under
`/:region/*`, and a `RegionGuard` validates the segment and mounts
`<RegionProvider>` for the subtree.

---

## Using translations in a component

```tsx
import { useT } from '../../i18n';

export default function MyPage() {
  const t = useT();
  return (
    <>
      <h1>{t('login.title')}</h1>
      <input placeholder={t('login.emailLabel')} />
      <button>{t('common.continue')}</button>
    </>
  );
}
```

`t(key)` keys are **dot-paths into the `Translation` shape** and are
type-checked at compile time — typos and missing keys break the build.

You can also interpolate variables:

```ts
t('greeting.hello', { name: 'Anna' });   // "Ahoj, Anna" (with `{name}` token in the string)
```

## Region-aware data

Need a value that varies per region but isn't a translation (e.g. an
external URL, a currency code, a country label)? Read it from the region
config:

```tsx
import { useRegion } from '../../i18n';

const { region } = useRegion();
region.code;          // 'SK' | 'EN'
region.currency;      // 'EUR'
region.countryLabel;  // 'Slovensko'         (bare country name)
region.footerLabel;   // 'Slovensko | SK'    (country + code, for footer)
region.urls.faq;      // region-specific FAQ link
```

## Region-aware navigation

Always use `useRegionNavigate()` instead of `useNavigate()` from
`react-router-dom`. It transparently prefixes absolute paths with the
active region:

```tsx
import { useRegionNavigate } from '../../i18n';

const navigate = useRegionNavigate();
navigate('/login');               // → /SK/login (or /EN/login, …)
navigate('/dashboard/vouchers');  // → /SK/dashboard/vouchers
navigate(-1);                     // history back, unchanged
```

For `<Navigate to=…>` redirects in route definitions, just include the
region in the path explicitly (`/${region.code}/login`).

---

## Adding a new region (e.g. `CZ`)

1. **Register the region** in `src/i18n/regions.ts`:

   ```ts
   export type RegionCode = 'SK' | 'EN' | 'CZ';

   export const REGIONS: Record<RegionCode, RegionConfig> = {
     // ...
     CZ: {
       code: 'CZ',
       locale: 'cs',
       countryLabel: 'Česko',
       footerLabel: 'Česko | CZ',
       languageLabel: 'Čeština',
       htmlLang: 'cs-CZ',
       currency: 'CZK',
       urls: {
         faq:    'https://www.c-and-a.com/cz/cs/.../caste-otazky',
         terms:  'https://www.c-and-a.com/cz/cs/.../obchodni-podminky',
         privacy:'https://www.c-and-a.com/cz/cs/.../ochrana-soukromi',
         moreInfo:'https://www.c-and-a.com/cz/cs/corporate/company/foryou',
         shop:   'https://www.c-and-a.com/cz/cs/shop',
         home:   'https://www.c-a.com',
       },
     },
   };
   ```

2. **Create the locale file** `src/i18n/locales/cs.ts` — copy `en.ts` as
   a starter and translate every leaf string. (`Translation` typing keeps
   the shape locked in.)

3. **Register the locale** in `src/i18n/locales/index.ts`:

   ```ts
   import { cs } from './cs';
   export const LOCALES = { sk, en, cs };
   ```

That's it — `/CZ/home`, `/CZ/login`, … now work and render Czech copy with
Czech-specific links.

---

## Rendering JSX inside translated strings

Some translations need styled or interactive elements inside them
(e.g. links inside a sentence, italicised brand text). Use
`renderWithPlaceholders` for that:

```tsx
import { renderWithPlaceholders, useT, useRegion } from '../../i18n';

const t = useT();
const { region } = useRegion();

<p>
  {renderWithPlaceholders(t('register.consent.termsLine'), {
    terms:   <a href={region.urls.terms}>{t('register.consent.termsLink')}</a>,
    privacy: <a href={region.urls.privacy}>{t('register.consent.privacyLink')}</a>,
  })}
</p>
```

The translation string just contains `{terms}` / `{privacy}` markers and
the rendered output keeps each translatable phrase together with its
markup.

---

## Locale-aware validators

`react-hook-form` validators live in `src/utils/validators.ts`. Anything
that emits user-visible copy is exposed as a **factory** that takes the
already-translated messages, so locale text never lives in `utils/`:

```tsx
import { useT } from '../../i18n';
import { passwordStrengthValidator, nameValidatorFactory } from '../../utils/validators';

const t = useT();
const passwordStrength = passwordStrengthValidator({
  needsUpper:  t('validators.passwordNeedsUpper'),
  needsLower:  t('validators.passwordNeedsLower'),
  needsNumber: t('validators.passwordNeedsNumber'),
  noSpace:     t('validators.passwordNoSpace'),
});
const nameValidator = nameValidatorFactory({
  invalid:        t('validators.nameInvalid'),
  noSpecialChars: t('validators.nameNoSpecialChars'),
});
```

---

## Service-layer errors

Services that run outside React cannot call `useT()` directly. The
convention is to throw locale-agnostic error subclasses with a `code`,
and let call sites translate the code:

```ts
catch (err) {
  if (err instanceof MyServiceError) {
    toast.show(
      err.code === 'permission_denied'
        ? t('myService.permissionDenied')
        : t('myService.cancelled')
    );
  }
}
```

---

## CMS lookup keys

Some backends return content keyed by a **localised name** (e.g. the
Capillary loyalty CMS uses Slovak entry names like `"Funguje to takto"`).
These keys are stored under `cmsKeys.*` in each locale file so that the
right key is used per region without hard-coding Slovak strings inside
TSX files:

```tsx
const list = res?.rewardList ?? [];
const howItWorks = list.find((el) => el.name === t('cmsKeys.pointsHowItWorks'));
```

---

## Migration status

All surfaces have been migrated to `t(...)`. There are no hard-coded
user-facing strings left in `src/components` or `src/pages`. Any new
copy should be added to `locales/sk.ts` first; TypeScript then forces
you to mirror the key in every other locale.

Migrated:

- `src/components/Header.tsx`, `HeaderBl.tsx`, `Footer.tsx`
- `src/pages/home/HomePage.tsx`
- `src/pages/login/LoginPage.tsx`
- `src/pages/register/RegisterPage.tsx`
- `src/pages/dashboard/DashboardPage.tsx` (incl. all popups & subforms)
- `src/pages/points/PointsPage.tsx`
- `src/pages/voucher/VouchersPage.tsx` (incl. coupon blocks)
- `src/pages/resetpassword/ResetPasswordPage.tsx`
- `src/pages/passwordupdate/PasswordUpdatePage.tsx`
- `src/pages/unsubscribeinfopage/UnsubscribeInfoPage.tsx`
- `src/pages/errorpage/LoginErrorPage.tsx`
- `src/utils/validators.ts` (factory pattern)
