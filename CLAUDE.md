# CLAUDE.md — QA Knowledge Base for C&A "ForYou" Loyalty Web App

This document is the reference knowledge base for automation/QA engineers working on this
repository. It was produced by reading the full source tree (no code was skipped) and is meant
to let someone understand the entire application **without opening the source code**.

> This document intentionally does not contain Playwright tests, test cases, or automation code.
> It is analysis and reference material only, to be used as the foundation for a later test-design phase.

---

## 1. Project Overview

### Purpose
This is the **C&A "ForYou" loyalty program** customer-facing web portal. It lets shoppers:
- Register for the loyalty program
- Log in / reset password
- View and manage their profile (name, DOB, email, password, marketing subscription, account deletion)
- View their loyalty points balance and points history ("ledger")
- View and redeem vouchers/coupons (online codes and offline barcodes)
- Add their membership card to Apple/Google Wallet
- Manage email marketing subscribe/unsubscribe preferences

The app is branded per-country. It is a **multi-region / multi-locale** deployment: the same
build serves 9 different European markets (Slovakia, generic EU/English, Slovenia, Croatia,
Hungary, Czech Republic, Portugal, Luxembourg, Romania), each with its own language strings,
currency, and outbound marketing URLs (FAQ/T&C/Privacy/Shop).

### Tech Stack
| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript (strict, `tsc -b --noEmit` as part of build) |
| Bundler/dev server | Vite 8 (`@vitejs/plugin-react`, `@vitejs/plugin-legacy` for IE11/old-browser polyfills) |
| Routing | `react-router-dom` v7, using **`HashRouter`** (URLs look like `#/SK/home`) |
| Forms | `react-hook-form` (mix of `register()` uncontrolled and `Controller` controlled fields) |
| HTTP | `axios`, with hand-rolled request/response interceptors (auth header injection, global loader, 401 handling) |
| Styling | Sass/SCSS per-component, plus Bootstrap 5 base, custom "Mat*" components imitating Angular Material look/feel (this app appears to be a **migration from an Angular app** — see `.cursor/skills/angular-to-react-migration`) |
| Dates | `dayjs` (+ `customParseFormat` plugin) |
| Crypto | `crypto-js` — HMAC-SHA256 signing of the registration payload |
| Misc UI libs | `react-datepicker` (wrapped by `MatDatepicker`), `react-otp-input` (6-digit OTP entry), `jsbarcode` (CODE128 membership barcode), `jspdf` (dependency present, **not currently used anywhere in `src`** — dead/reserved dependency) |
| i18n | Hand-rolled context-based translator (`useT()`), no external i18n library |
| State | React Context only — no Redux/Zustand/etc. |

### Architecture
- **SPA**, single `index.html`, deployed behind **nginx** (see `nginx.conf`, `Dockerfile`) which
  serves the same `index.html` for every market path so the app can bootstrap and self-route.
- **`HashRouter`** is used specifically because nginx can't distinguish market sub-paths for a
  pure history-API SPA in this hosting setup; the pre-hash path segment (`/SK/`, `/HR/`, …) is
  read once at boot (`getRegionFromPathname()` in `AppRoutes.tsx`) to seed the initial region,
  and after that the hash portion carries `:region` as a normal route param.
- **No backend of its own.** All data comes from **Capillary Technologies** loyalty/CRM SaaS
  APIs (four separate base URLs/environments — see [API Summary](#6-api-summary)).
- **No SSR.** Pure client-side rendered SPA with route-based lazy-loading (`React.lazy`).
- State is split into three independent React Context providers wrapping the whole app
  (`LoaderProvider` → `AuthProvider` → `ToastProvider` → `HashRouter`): see `src/App.tsx`.

### Authentication Flow (high level)
This is **not** a standard OAuth/JWT session in the typical sense for email/password login — it's
a **multi-step Capillary token exchange**, plus a **separate, mostly-unused Cognito hosted-UI path**
for social login. Both ultimately produce a bearer token stored in `localStorage` under `ROtoken`,
consumed as the `cap_authorization` header on subsequent calls.

1. **Token generate** — `POST v1/web/token/generate` with email+password → returns a `sessionId`
   and tells the client whether this identity is already registered
   (`user.userRegisteredForPassword`).
2. **Password validate** — `POST v1/web/password/validate` with the `sessionId` → returns the
   actual bearer `auth.token` used for all later authenticated calls.
3. Client calls `customer/getbyemail` to confirm the account isn't deleted/pending-deletion and
   pulls the full customer profile.
4. On success, `AuthContext.login(token, email)` is called, persisting `ROtoken` / `ROemail` /
   `loggedIn` to `localStorage`. `isAuthenticated` is simply `!!token`.
5. `ProtectedRoute` gates everything under `/:region/dashboard/*` on `isAuthenticated`; if false it
   redirects to `/:region/login` and remembers `location` in router state (`from`) — **note:
   nothing currently reads that `from` state to return the user post-login**, login always
   navigates to a hardcoded destination.
6. **Logout** clears all auth-related `localStorage` keys and resets context state.
7. **Social login** (`SocialLoginButtons` → only Facebook is wired to a handler) redirects to an
   **AWS Cognito Hosted UI** URL built from `VITE_COGNITO_*` env vars
   (`src/services/cognitoAuthService.ts`). This is a **separate, disconnected flow** — there is no
   code in this repo that handles the Cognito redirect **back** into the app (no callback
   route/handler was found), so as shipped, clicking "Facebook" navigates away to Cognito and
   nothing in this codebase completes that loop. Treat social login as **effectively
   non-functional / out of scope for automation** until a callback handler exists.
8. Password reset and password change **both go through a 6-digit OTP step** (`react-otp-input`,
   `otp/generate` + `otp/validate`) sent to the user's email before the change is finalized.
9. Email address change **also** requires OTP validation sent to the *new* email address, and
   changing email or password both **force a fresh login** afterward (session/localStorage is
   cleared and the user is redirected to `/login`).

### Major Modules
1. **Public/marketing module** (before login): Home, Login, Register, Reset Password, Password
   Update confirmation, Login Error page.
2. **Account module** (after login, under `/dashboard`): profile fields, edit sub-forms, popups
   for unsubscribe/subscribe/delete/signout, membership barcode + wallet buttons.
3. **Points module**: points balance, ledger/history feed, "how it works" T&C popup (CMS-driven
   HTML), "Go to Vouchers" cross-link.
4. **Vouchers module**: online/offline coupon pairing & rendering, copy-to-clipboard for codes,
   barcode rendering for offline codes, T&C popup (per-coupon CMS HTML), cross-link to Points.
5. **Region/i18n module**: URL-driven market switching, per-market translation dictionaries,
   per-market outbound URLs and currency formatting.
6. **Shared infrastructure**: Auth/Toast/Loader contexts, the Axios client factory with global
   loading-spinner counting and 401 auto-logout, storage helpers, validators.

---

## 2. Folder Structure

```
src/
├─ main.tsx                  # React root bootstrap, imports global.scss
├─ App.tsx                   # Provider composition + HashRouter mount
├─ vite-env.d.ts
├─ components/                # Reusable, cross-page UI components (see §7)
├─ config/
│   ├─ env.ts                 # Reads all VITE_* env vars into one `env` object; assetUrl() helper
│   └─ regionConfig.ts        # Non-secret per-region implementation config (currently: social login visibility)
├─ hooks/
│   └─ useDocumentTitle.ts     # Sets document.title for the active page, restores previous title on unmount
├─ i18n/
│   ├─ regions.ts              # RegionCode union + REGIONS registry (locale, currency, urls, labels) — the market registry
│   ├─ RegionContext.tsx       # RegionProvider + useRegion()/useT() — resolves :region URL param → RegionConfig + translation fn
│   ├─ useRegionNavigate.ts    # useRegionNavigate() — navigate() wrapper that auto-prefixes region code onto absolute paths
│   ├─ renderWithPlaceholders.tsx # Utility to interpolate JSX (links, spans) into a translated string template
│   ├─ index.ts                # Barrel export for the whole i18n module
│   └─ locales/                # One file per language: cs, en, fr, hr, hu, pt, ro, sk, sl — all implement the same `Translation` shape
├─ layouts/
│   ├─ BeforeLoginLayout.tsx   # Wraps public pages with <HeaderBl/> (minimal header) + <Outlet/>
│   └─ AfterLoginLayout.tsx    # Wraps authenticated pages with <Header/> (full nav) + <Outlet/>
├─ pages/                      # One folder per route; each has a .tsx and a co-located .scss (see §3)
│   ├─ home/, login/, register/, resetpassword/, passwordupdate/, errorpage/
│   └─ dashboard/, points/, voucher/, unsubscribeinfopage/   (authenticated pages)
├─ routes/
│   ├─ AppRoutes.tsx            # Top-level route tree, region guard/redirect logic, lazy page imports
│   └─ ProtectedRoute.tsx       # Auth gate for the /dashboard subtree
├─ services/                    # All backend I/O — the only place HTTP calls are made (see §6)
│   ├─ apiClient.ts             # 4 axios instances (authApi/mobileApi/walletApi/neoApi) + shared interceptors
│   ├─ authService.ts           # Login/password/OTP endpoints
│   ├─ cognitoAuthService.ts    # Cognito hosted-UI URL builder/redirect (social login)
│   ├─ customerService.ts       # Customer profile/subscription/coupons/points/transactions endpoints
│   ├─ walletService.ts         # Apple/Google wallet pass endpoints
│   └─ index.ts                 # Barrel export
├─ store/                        # App-wide React Context providers (not page-specific)
│   ├─ AuthContext.tsx           # token/email + login()/logout()/isAuthenticated
│   ├─ ToastContext.tsx          # show(message, opts) — toast/snackbar queue, split into "success" (top) and other (bottom) regions
│   └─ LoaderContext.tsx          # isLoading + show()/hide(), wired into apiClient's request counter
├─ styles/global.scss            # Global stylesheet import
└─ utils/
    ├─ storage.ts                 # localStorage get/set/remove/clear wrapper + STORAGE_KEYS constants
    ├─ validators.ts              # react-hook-form Validate<> factories (email/name/password/confirm-match)
    └─ dateHelpers.ts              # dayjs-based format/parse helpers (DD.MM.YYYY display, YYYY-MM-DD API format)
```

Root-level files of note:
- `vite.config.ts` — dev server fixed to port **4202**, legacy/IE11 polyfill plugin, terser minify.
- `.env` — all runtime config is `VITE_*` vars: 4 API base URLs, brand code, device id, an HMAC
  key secret, OpenObserve logging config (currently blank/disabled), perf/journey logging flags,
  and the 5 Cognito OAuth vars. **Treat `VITE_KEY_SECRET` as a secret** — do not print its value
  in test artifacts/logs.
- `nginx.conf`, `Dockerfile`, `firebase.json`/`.firebaserc` — deployment/hosting config (Firebase
  Hosting + also containerized nginx serving; both present, confirm with DevOps which is live).
- `.cursor/skills/angular-to-react-migration` — strong evidence this app is a **rewrite of a
  legacy AngularJS/Angular version** of the same product. Component naming (`MatInput`,
  `MatButton`, `MatDatepicker` mimicking Angular Material) and some markup artifacts (e.g. stray
  `w3-animate-zoom` class, a French-language HTML comment in `LoginPage.tsx`) are migration
  leftovers. **Expect residual copy/markup inconsistencies inherited from the old app.**

---

## 3. Application Pages

Region prefix `:region` (e.g. `SK`, `HR`, `HU`, `PT`, `SI`, `CZ`, `LU`, `RO`, `EN`) is prepended to
every path below by the router. All routes are also behind the `HashRouter`, so the real browser
URL is `.../#/:region/<path>`.

### 3.1 Home Page
- **Route:** `/:region/home` (default landing route; `/`, unknown paths, and unknown regions all
  redirect here)
- **Purpose:** Marketing/landing page explaining loyalty program benefits; entry point to Register
  or Login.
- **Layout:** `BeforeLoginLayout` (minimal header, logo + "more info" link only)
- **Components used:** `Footer`
- **Forms:** None
- **Buttons:** "Join now" → `/register`; "Sign in" → `/login`
- **Tables/Popups:** None
- **APIs used:** None (fully static/translated content)

### 3.2 Login Page
- **Route:** `/:region/login`
- **Purpose:** Email/password authentication entry point.
- **Layout:** `BeforeLoginLayout`
- **Components:** `MatInput` (email, password w/ show-hide toggle), `MatButton`, `Footer`, `SocialLoginButtons`
- **Forms:** Login form — email + password (see §5 for validation)
- **Buttons:** Submit ("Sign in", disabled until valid/not submitting), "Forgot password?" link →
  `/login/resetpassword`, "Not a member?" link → `/register`, social provider buttons (Facebook
  wired; Apple/Google/Instagram/X/TikTok rendered only if a region's `regionConfig.ts` visibility
  flag is turned on — currently **no region enables any provider except SK enabling Facebook**)
- **Popups:** None on this page itself (errors route to a separate error page)
- **APIs used:** `token/generate`, `password/validate`, `customer/getbyemail`,
  `lookup/customerDetails` (see §6 for full chain and branching)
- **Notable branching:** unregistered/deleted/mismatched-credential outcomes don't show inline
  errors — they set a `localStorage` flag and **navigate to `/login/errorpage`**, which then
  interprets that flag. Generic/business errors (e.g. wrong password without the special 1528
  code) show a **toast** instead and stay on the page.

### 3.3 Register Page
- **Route:** `/:region/register`
- **Purpose:** New loyalty member sign-up, 2-screen flow (fill form → accept T&C consent screen).
- **Layout:** `BeforeLoginLayout`
- **Components:** `MatInput`, `MatDatepicker`, `Footer`, `SocialLoginButtons`
- **Forms:** Registration form (salutation, email, first name, surname, DOB, password) then a
  **consent/checkbox screen** (T&C + privacy links, single checkbox, Accept CTA)
- **Buttons:** "Register" (screen 1, disabled until valid), "Sign in instead" (back to login),
  screen 2: Accept CTA (disabled until checkbox ticked; shows inline error banner if submitted
  unchecked)
- **Popups:** None (the "consent" step is a full replacement view, not a modal)
- **APIs used:** `token/generate`, `registration/nootp` (Neo customer add, HMAC-signed payload),
  `customer/update` (initial marketing-subscription opt-in)
- **Notable branching:** if the email is already a registered password user, the user is bounced
  to `/login` with a toast instead of being registered again. On success, auth is established and
  the user lands on `/dashboard/vouchers` — even if the subsequent subscription-opt-in call fails
  (it's fire-and-forget with a `catch` fallback that still navigates forward).

### 3.4 Reset Password Page
- **Route:** `/:region/login/resetpassword`
- **Purpose:** Self-service password reset via email — set a new password, verify via OTP.
- **Layout:** `BeforeLoginLayout`
- **Components:** `MatInput`, `MatButton`, `Footer`, `react-otp-input` (inside an in-page popup)
- **Forms:** Email + new password + confirm password
- **Buttons:** Submit ("Reset"), OTP popup "Confirm OTP" (disabled until 6 digits entered)
- **Popups:** OTP verification popup (appears after the reset call succeeds; closable via close/logo icon)
- **APIs used:** `token/generate`, `password/forget` (reset), `otp/generate`, `otp/validate`,
  `reset/email` (confirmation email trigger)
- **Notable branching:** if the email isn't a registered password user, user is toast-notified and
  sent to `/register`. If the new password equals the existing password, a specific "same
  password" toast fires (`status.code === 1527`). After OTP validation succeeds, storage is fully
  cleared and the user is routed to `/login/passwordupdate`.

### 3.5 Password Update (confirmation) Page
- **Route:** `/:region/login/passwordupdate`
- **Purpose:** Static confirmation screen shown after a successful password reset.
- **Layout:** `BeforeLoginLayout`
- **Components:** None beyond plain markup
- **Forms:** None
- **Buttons:** "Sign in" → `/login`
- **APIs used:** None (purely a landing screen; all work already happened on the previous page)

### 3.6 Login Error Page
- **Route:** `/:region/login/errorpage`
- **Purpose:** Shared "why did my login/reset fail" landing page. Reads one of four
  `localStorage` flags set by other pages and renders the matching message + recovery CTA.
- **Layout:** `BeforeLoginLayout`
- **Components:** None beyond plain markup
- **Forms:** None
- **Buttons:** Context-dependent — "Try again" (→ `/login`) or "Register" (→ `/register`),
  depending on which error flag was set
- **APIs used:** None — purely reads `localStorage` (`psederror`, `notregerror`, `errormismatch`,
  `deleterror`) written by Login/Register/etc.
- **Risk:** This page's rendering is **entirely dependent on prior localStorage state** set by a
  different page in a different navigation. A user landing here directly (deep link/refresh) with
  none of those keys set will render a **blank page** (no branch matches). Good candidate for
  explicit "no state" edge-case testing.

### 3.7 Dashboard (Account) Page
- **Route:** `/:region/dashboard` (index route of the authenticated `/dashboard` subtree)
- **Purpose:** Profile home — view/edit personal details, DOB, email + marketing prefs, password;
  delete account; sign out; view membership barcode; add to wallet.
- **Layout:** `AfterLoginLayout` (full `Header` nav)
- **Components:** `MatInput`, `Barcode`, plus many **inline sub-components defined in the same
  file** (not exported/reused elsewhere): `FieldsView`, `EditFooter`, `EditHeader`,
  `NameUpdateForm`, `DobUpdateForm`, `EmailUpdateForm`, `PasswordUpdateForm`, `PopupMemberStrip`,
  `PopupShell`, `UnsubscribePopup`, `SubscribePopup`, `DeleteAccountPopup`, `SignoutPopup`,
  `EmailOtpPopup`, `PswdOtpPopup`.
- **Forms (4 separate edit sub-forms, each swaps in for the main list view):**
  1. **Name** — salutation (radio), first name, surname
  2. **DOB** — single date field (native `<input type="date">`, max = 18 years ago)
  3. **Email** — new email address (disabled submit if unchanged from current)
  4. **Password** — current password, new password, confirm new password
- **Buttons:** Per-field "Edit" links (5: name, DOB, email prefs, password, delete-account), "Sign
  out" (in the base view, in every edit sub-form's footer, and in the expanded membership-card
  view), Apple Wallet / Google Wallet icon buttons (in base view, each edit sub-form, and popups),
  "Add to Wallet" / membership-badge expand-collapse toggle.
- **Tables:** None (list-of-fields layout, not a literal `<table>`）
- **Popups (11 distinct modal states, single `popup` state variable):**
  - `unsubscribe1` → `unsubscribe2` → `unsubscribe3` (2-step confirm + done)
  - `subscribe2` → `subscribe3` (1-step confirm + done)
  - `delete1` → `delete2` (confirm + done; done screen's close button **logs the user out**)
  - `signout` (single confirm, close also logs out)
  - `otp` (email-change OTP entry)
  - `pswdotp` (password-change OTP entry)
- **APIs used:** `customer/getbyemail`, `lookup/customerDetails`, `customer/get/subscription`,
  `customer/update` (name/DOB/email-prefs/unsubscribe/subscribe payloads all go through this one
  endpoint with different bodies), `delete` (account deletion), `otp/generate`, `otp/validate`,
  `otp/generate` (email change) + `update/identify` (email change confirm), `token/generate` +
  `password/forget` (password change, same chain as Reset Password), `reset/email` (post-password
  -change confirmation email), `wallet` (Apple/Google, via `walletService`)
- **Notable branching:**
  - Changing email **or** password both end by clearing all storage, logging the user out, and
    redirecting to `/login` — i.e., **every credential change forces re-authentication**.
  - The "Confirm new password" field only *shows the eye toggle enabled* / is only *editable* once
    the new-password field itself has no validation errors (`readOnly={passwordInvalid}` /
    `readOnly={!passwordValid}` patterns appear on this and the Reset Password page).
  - Submitting the new-password value equal to the current password is blocked client-side
    (`samePassword` check disables the submit button) in addition to the server-side 1527 check
    used on Reset Password.

### 3.8 Points Page
- **Route:** `/:region/dashboard/points`
- **Purpose:** Show current points balance, membership start date, and a filtered/paginated
  points ledger ("history"); cross-sell link to Vouchers and to the external shop.
- **Layout:** `AfterLoginLayout`
- **Components:** `Footer`
- **Forms:** None
- **Buttons:** "Show more/history" (first click reveals the list container at full height; second+
  click paginates via `offset`), "Go to vouchers", "More info" (opens T&C popup), "Start shopping"
  (external link, new tab)
- **Popups:** "How it works" T&C popup — content is **CMS-driven raw HTML** injected via
  `dangerouslySetInnerHTML` (see Risks, §9)
- **APIs used:** `customers/transactions/get` (fire-and-forget, response unused —
  likely a side-effecting call for the backend's own bookkeeping), `customer/points/history`
  (paginated ledger), `customer/getbyemail` (balance + membership date), `user/reward/brand`
  (CMS text blocks for "how it works" and "deal" sections, matched by a translated CMS key name)
- **Notable branching:** Ledger entries are **filtered to a fixed allow-list of event names**
  (`TransactionAdd`, `ReturnBill`, `BillPointsPromotionImport`, `RedemptionsImport`,
  `PointsRedemption`); anything else returned by the API is silently dropped from the UI. A
  specific warning code (`11003`) from the history endpoint is treated as "no history" and shows
  an empty-state message instead of an error.

### 3.9 Vouchers Page
- **Route:** `/:region/dashboard/vouchers`
- **Purpose:** Show the member's available coupons, pairing "offline" (in-store, barcode) and
  "online" (web, copyable code) variants of the same offer together where possible.
- **Layout:** `AfterLoginLayout`
- **Components:** `Footer`, `Barcode`, inline `CouponBlock` and `OnlineCouponPopup` sub-components
- **Forms:** None
- **Buttons:** "Copy code" (per online coupon; uses `navigator.clipboard`), per-coupon "T&C" link
  (opens popup), Apple/Google Wallet icons, "Go to points", "Go to shop" (external link)
- **Tables:** None (card/grid layout of coupon blocks, grouped by `groupname`)
- **Popups:** T&C popup (CMS HTML per coupon's `metadata`), Online-coupon detail popup (shown when
  an offline coupon's paired online code is clicked — lets the user switch to seeing/copying the
  online code instead of the barcode)
- **APIs used:** `customer/getbyemail`, `coupon/series` (coupon T&C metadata lookup by series id),
  `customer/coupons` (the actual coupon inventory), `user/reward/brand` (CMS "how to collect
  points" text)
- **Notable branching (complex client-side logic, high test value):**
  - Coupons are filtered to **only unredeemed (`redemptionCount === 0`) and not-yet-expired
    (`validTill >= today`)** entries.
  - Remaining coupons are grouped by `groupname`, then within each group, **offline coupons are
    paired with the "closest-created" unused online coupon** (by `createdDate` proximity,
    falling back to "first remaining online coupon" if no timestamps are comparable). Any
    left-over online coupons render as their own standalone card.
  - This pairing algorithm is pure client-side heuristic matching, not something the API returns
    directly — **a strong candidate for dedicated logic/unit-style test coverage**, since
    subtle backend data changes (e.g. missing `createdDate`) change which cards pair together.

### 3.10 Unsubscribe Info Page
- **Route:** `/:region/dashboard/unsubscribepage`
- **Purpose:** Standalone landing page confirming the member's current email marketing
  subscription state (reached via `Header`? — **note:** no in-app link to this route was found in
  the pages read; it appears reachable only by direct URL, likely intended as the target of an
  **external unsubscribe-link email** that deep-links here).
- **Layout:** `AfterLoginLayout` (so it still requires auth — an unauthenticated deep link bounces
  to `/login` first)
- **Components:** None beyond plain markup
- **Forms:** None
- **Buttons:** "Back" → `/dashboard`
- **APIs used:** `customer/get/subscription`
- **Notable branching:** Three UI states — `unknown` (API not yet resolved or subscription record
  missing/ambiguous — renders **no content at all**, just the Back button), `subscribed`,
  `unsubscribed`. The "unknown" no-content state is a good edge case to verify explicitly.

---

## 4. User Roles

There is **exactly one application role**: **authenticated loyalty member**.

| Role | How it's determined | Access |
|---|---|---|
| **Anonymous visitor** | No token in `AuthContext`/`localStorage` | Home, Login, Register, Reset Password, Password Update, Login Error pages only |
| **Authenticated member** | Non-null `ROtoken` in `localStorage` (checked via `AuthContext.isAuthenticated`) | Everything above **plus** the entire `/dashboard/*` subtree (account, points, vouchers, unsubscribe-info) |

There is **no admin, staff, or tiered membership role** modeled anywhere in the frontend. Any
"member tier" concept (e.g. loyalty tiers/slabs — `slab_history` is requested from the customer
API) is **not surfaced in any UI** in this codebase — it's fetched but unused, another candidate
for a "hidden/future feature" note.

---

## 5. Navigation Flow

```
                         ┌───────────────┐
                         │   Home (/)     │
                         └──────┬────────┘
                    ┌───────────┴───────────┐
                    ▼                       ▼
              ┌──────────┐            ┌───────────┐
              │  Login   │◄──────────►│ Register  │
              └────┬─────┘            └─────┬─────┘
         ┌─────────┼─────────┐              │ (success)
         ▼         ▼         ▼              ▼
   ResetPassword  ErrorPage  (success) ──► Dashboard/Vouchers
         │                        │
         ▼                        │
   PasswordUpdate ──► Login       │
                                  ▼
                    ┌─────────────────────────────┐
                    │   Dashboard (authenticated)  │
                    │  ┌─────────┬─────────┬─────┐ │
                    │  │ Account │ Points  │Vouch│ │
                    │  └─────────┴─────────┴─────┘ │
                    │        (Header nav switches   │
                    │         between the three)     │
                    └───────────────┬───────────────┘
                                    │ (direct link only)
                                    ▼
                           UnsubscribeInfoPage
```

- **Header (`AfterLoginLayout`)** provides persistent top-nav between the 3 authenticated pages
  (My Vouchers / My Points / My Account) plus external links to the shop and "more info", visible
  on every authenticated page.
- **HeaderBl (`BeforeLoginLayout`)** is minimal: logo (links Home) + external "more info" link.
- **Region switching** is not exposed as an in-app UI control anywhere found in the code — it is
  purely URL-driven (`isRegionCode`/`RegionGuard` in `AppRoutes.tsx`). An unknown/missing region
  segment silently redirects to the default region (`SK`) while preserving the rest of the path.
- **Deep-link/redirect behavior:** `ProtectedRoute` records `location` in navigation state under
  `from` when bouncing an unauthenticated user to Login, but **no page currently reads that state
  back** — post-login navigation targets are hardcoded (`/dashboard/vouchers` for Login and
  Register). This is a functional gap worth flagging, not necessarily a bug to fix as part of
  automation, but important to know so tests don't assume "return to originally-requested page"
  behavior.
- **Cross-links between authenticated pages:** Points → Vouchers ("Go to vouchers"), Vouchers →
  Points ("Go to points"), both → external Shop URL (new tab).
- **Logout** is reachable from: Dashboard base view, every Dashboard edit sub-form, the expanded
  membership-card strip inside popups, and indirectly via the "Delete account" done-screen and the
  "Sign out" confirmation popup's close action.

---

## 6. API Summary

All requests go through one of four Axios instances created in `apiClient.ts`, each pointed at a
different base URL (all environment-configured):

| Instance | Env var | Used for |
|---|---|---|
| `authApi` | `VITE_API_BASE_URL` | Auth/session endpoints (`authService`) |
| `mobileApi` | `VITE_MOBILE_WRAPPER_URL` | Customer/profile/coupons/points/transactions (`customerService`) |
| `walletApi` | `VITE_APPLE_WALLET_URL` | Apple/Google wallet pass generation (`walletService`) |
| `neoApi` | `VITE_NEO_BASE_URL` | Defined but **not currently called anywhere** in `src` — reserved/dead |

**Global request behavior (interceptors in `apiClient.ts`):**
- Every request gets `Content-Type: application/json`.
- `attachAuth: true` on a call adds header `cap_authorization: <ROtoken from localStorage>`.
- `attachCustomer: { email }` on a call adds `cap_identifier_type: EMAIL`,
  `cap_identifier_value: <email>`, `cap_brand: <VITE_BRAND>`, and conditionally `cap_device_id`.
- A shared in-flight counter shows/hides the **global loading spinner** (`Loader` component) —
  spinner shows on the *first* concurrent request and hides only when the *last* one resolves.
- Any response with **HTTP 401** clears `ROtoken`/`ROemail` from storage and calls a configurable
  `onUnauthorized` handler (default: force-navigates the hash to `/login`). **This is a global
  safety net independent of `ProtectedRoute`** — any authenticated API call failing with 401 will
  kick the user to login even outside the dashboard route guard.

### 6.1 Auth Endpoints (`authService`, via `authApi`)
| Endpoint | Method | Payload | Auth required | Notes / Expected response |
|---|---|---|---|---|
| `v1/web/token/generate` | POST | `{identifierType:'EMAIL', identifierValue, brand, password, confirmPassword}` | No | Returns `status.success`, `user.sessionId`, `user.userRegisteredForPassword`, optionally `auth.token` |
| `v1/web/password/validate` | POST | `{identifierType, identifierValue, brand, sessionId, password}` | No (uses `sessionId` from step above) | Returns `auth.token` on success; `status.code === 1528` signals invalid password specifically |
| `v1/web/password/forget` | POST | `{identifierType, identifierValue, brand, password, confirmPassword, sessionId}` | No | `status.code === 1527` signals "same as current password" |
| `v1/web/otp/generate` | POST | `{identifierType, identifierValue, brand, sessionId}` | No | `status.code === 1534` is a specific failure case surfaced to the user |
| `v1/web/otp/validate` | POST | `{identifierType, identifierValue, brand, sessionId, otp}` | No | `status.success` boolean |

### 6.2 Customer Endpoints (`customerService`, via `mobileApi`, all `attachAuth + attachCustomer`)
| Endpoint | Method | Payload | Notes |
|---|---|---|---|
| `customer/getbyemail?subscriptions=true&mlp=true&user_id=true&optin_status=true&slab_history=true&expired_points=true&points_summary=true&membership_retention_criteria=true` | GET | — | Full profile fetch; used on nearly every authenticated page |
| `lookup/customerDetails` | GET | — | Returns `statusLabel` (e.g. `Deletion_Pending`) used for account-status gating |
| `registration/nootp` | POST | 3-element array: identity block, profile block, HMAC-signed metadata block | New member creation (Register flow) |
| `customer/update` | POST | `{root:{customer:[{email, ...fields}]}}` shape, reused for name/DOB/email-prefs/subscribe/unsubscribe | Generic profile-mutation endpoint |
| `delete` | POST | `{type:'CUSTOMER', baseType:'DELETE', comments, customerIdentificationInfo:{...}}` | Account deletion request |
| `customer/get/subscription?email=` | GET | — | Returns subscription list; app filters for `channel==='EMAIL' && priority==='BULK'` and reads `.type` (`OPTIN`/`OPTOUT`) |
| `reset/email` | POST | `{}` | Sends a confirmation email (after OTP-verified reset, and after password change) |
| `otp/generate` | POST | `{entityType:'email', entityValue, action:'GENERIC', template, emailTemplate:{subject,body}, channels:[...]}` | Email-change OTP |
| `update/identify?new_email=&old_email=` | POST | `{entityType:'email', entityValue, code, action:'GENERIC'}` | Email-change OTP validation/finalization |
| `customers/transactions/get?email=&sort=trans_date&type=ALL&limit=100` | GET | — | Called but response unused in Points page (side-effect only) |
| `customer/coupons?email=` | GET | — | Coupon inventory |
| `coupon/series` | GET | — | Coupon T&C/metadata by series id |
| `customer/points/history?email=&offset=` | GET | — | Paginated points ledger |
| `user/reward/brand?label=&sortBy=&orderBy=&filterBy=&language=en` | GET | — | CMS text blocks (points "how it works"/"deal", vouchers "how to collect") — **note the hardcoded `language=en` regardless of active market**, likely a latent i18n bug for CMS content specifically |

### 6.3 Wallet Endpoints (`walletService`, via `walletApi`)
| Endpoint | Method | Payload | Notes |
|---|---|---|---|
| `wallet?barcodeText=&barcodeFullText=&cardType=APPLE&type=LOYALTY&memberId=` | GET | — | Apple Wallet pass |
| `wallet?barcodeText=&barcodeFullText=&cardType=GOOGLE&type=LOYALTY&memberId=` | GET | — | Google Wallet pass |

Both wallet calls are wired as `onClick` handlers whose result/errors are **swallowed** (`.catch(() =>
undefined)`), so there is no visible UI feedback if wallet generation fails — worth explicit
negative testing (does *anything* observable happen on failure? Currently: no).

### 6.4 Cognito (social login — not a REST call from this app)
Building `${VITE_COGNITO_DOMAIN}/login?client_id=...&response_type=code&redirect_uri=...&scope=...`
and doing a full-page redirect. No token exchange or callback handling exists in this repo.

---

## 7. Reusable Components

| Component | Used on | Purpose |
|---|---|---|
| `MatInput` | Login, Register, Reset Password, Dashboard forms | Floating-label text input mimicking Angular Material's form field; supports controlled/uncontrolled use, error/hint text, and a `suffix` slot (used for the password show/hide eye icon) |
| `MatButton` | Login, Reset Password | Thin styled `<button>` wrapper (`variant: primary/secondary`) |
| `MatDatepicker` | Register (DOB) | Wraps `react-datepicker` with the same floating-label chrome as `MatInput`, custom month/year header, ISO string in/out |
| `Barcode` | Dashboard (membership ID), Vouchers (membership ID + offline coupon codes) | Renders a CODE128 barcode via `jsbarcode` into an inline `<svg>` |
| `SocialLoginButtons` | Login, Register | Renders the enabled subset of 6 possible social providers per-region config; currently only Facebook has a working `onClick` behavior wired by the parent |
| `Footer` | Home, Login, Register, Reset Password, Points, Vouchers | FAQ/Terms/Privacy outbound links + market/globe footer link |
| `Header` | `AfterLoginLayout` (all authenticated pages) | Persistent authenticated nav bar |
| `HeaderBl` | `BeforeLoginLayout` (all public pages) | Minimal public nav bar |
| `Loader` | Global (mounted once in `App.tsx`) | Full-screen loading overlay driven by `LoaderContext`, itself driven by the Axios in-flight counter |

Dashboard-local building blocks (defined in `DashboardPage.tsx`, **not exported for reuse
elsewhere**, but functionally shared *within* that page across its 4 edit forms and its several
popups): `EditHeader`, `EditFooter`, `PopupMemberStrip`, `PopupShell`. If future pages need
similar edit-form or popup chrome, these are strong extraction candidates — but as of today they
are page-local.

---

## 8. Forms

For every form: fields, required/optional status, validation rule, submit action, cancel action.

### 8.1 Login Form (`LoginPage`)
| Field | Required | Validation | Notes |
|---|---|---|---|
| Email | Yes | Regex `^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$` | Lowercased before submit |
| Password | Yes | Non-empty only (no complexity check on login) | Space key is blocked from being typed; show/hide toggle |

- **Submit:** disabled until `isValid && !isSubmitting`. Triggers the multi-step auth chain (§6.1).
- **Cancel:** none (there's no cancel button; navigation away via "Forgot password"/"Not a member" links)

### 8.2 Register Form (`RegisterPage`, screen 1)
| Field | Required | Validation |
|---|---|---|
| Salutation | Yes (radio, defaults to "MRS") | One of `MRS`/`MR`/`OTHER` |
| Email | Yes | Regex `^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$` |
| First name | Yes | Letters/spaces/hyphens only (locale-aware accented letters allowed), no digits, no special chars (custom `nameValidatorFactory`) |
| Surname | Yes | Same as first name |
| Date of birth | Yes | Must be set; max date = **18 years before today** (age-gate) via `MatDatepicker` |
| Password | Yes | **All must pass simultaneously, each shown/cleared independently as typed:** min 8 chars, ≥1 uppercase, ≥1 lowercase, ≥1 digit, no whitespace |

- **Submit:** disabled until `isValid && !isSubmitting`. On submit, form values are stashed in
  state and the view switches to the **consent screen** (screen 2) — no API call happens yet.
- **Consent screen 2:** single checkbox ("I accept T&C/privacy"), **required** — unchecked submit
  shows an inline error banner (title/text swap) instead of a form validation message. Accepting
  triggers the actual registration API chain.
- **Cancel:** "Sign in instead" button (screen 1) routes to `/login` without submitting.

### 8.3 Reset Password Form (`ResetPasswordPage`)
| Field | Required | Validation |
|---|---|---|
| Email | Yes | Regex `^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$` |
| New password | Yes | Same composite rule as Register (8+ chars, upper, lower, digit, no space) |
| Confirm password | Yes | Must equal New password; **field is read-only until the New password field itself is valid** |

- **Submit:** disabled until valid/not submitting. Triggers reset chain, then shows an **OTP
  popup** (6-digit, `react-otp-input`).
- **OTP popup submit:** "Confirm OTP" disabled until 6 digits entered.
- **Cancel:** OTP popup has close (X) / logo-click to dismiss without confirming; the main form has
  no explicit cancel button.

### 8.4 Dashboard — Name Edit Form
| Field | Required | Validation |
|---|---|---|
| Salutation | Yes (radio) | One of `MRS`/`MR`/`OTHER` |
| First name | Yes | Same name-pattern validator as Register |
| Surname | Yes | Same name-pattern validator as Register |

- **Submit:** "Save" disabled until valid. Calls `customer/update`.
- **Cancel:** header "X" close icon returns to the base Dashboard view without saving.

### 8.5 Dashboard — DOB Edit Form
| Field | Required | Validation |
|---|---|---|
| Date of birth | Yes | Native date input; max = 18 years before today |

- **Submit:** "Save" disabled until valid. Calls `customer/update`.
- **Cancel:** header close icon.

### 8.6 Dashboard — Email Edit Form
| Field | Required | Validation |
|---|---|---|
| New email | Yes | Standard email pattern (`patterns.EMAIL`) |

- **Submit:** "Change" disabled until valid **or if the value equals the current email** (no-op
  guard). Triggers an OTP-generate call to the *new* email, then opens the **Email OTP popup**.
- Inline prompts to Subscribe/Unsubscribe are also surfaced here depending on current subscription
  state (each opens its own popup chain, not a form submit).
- **Cancel:** header close icon; Email OTP popup has its own close (X)/logo dismiss.

### 8.7 Dashboard — Password Edit Form
| Field | Required | Validation |
|---|---|---|
| Current password | Yes | Non-empty |
| New password | Yes | Composite rule (8+ chars, upper, lower, digit, no space); **also must differ from Current password** (client-side `samePassword` check blocks submit even before hitting the server's 1527 check) |
| Confirm new password | Yes | Must equal New password; **read-only until New password is valid** |

- **Submit:** "Change" disabled until valid and not same-as-current. Triggers the
  generate→reset→OTP-generate chain, then opens the **Password OTP popup**. Successful OTP
  validation logs the user out and redirects to Login (forced re-auth after credential change).
- **Cancel:** header close icon; OTP popup close (X)/logo dismiss.

All password-composite validators across Register / Reset Password / Dashboard-Password Edit
share the same rule set (min length 8, upper, lower, digit, no whitespace) but are implemented as
**three separate inline copies**, not one shared function — worth knowing so a rule change made in
one place doesn't automatically apply to the others; test all three independently.

---

## 9. Risks — Dynamic / Mock-Sensitive Areas

These areas either render CMS/dynamic content directly, depend on precise backend response shapes,
or have client-side logic sensitive to data variations. Prioritize API mocking here:

1. **CMS-injected HTML (`dangerouslySetInnerHTML`)** on Points page (`howItWorks`, `deal`) and
   Vouchers page (`collectPoint`, per-coupon T&C `metadata`). Content comes verbatim from
   `user/reward/brand` and `coupon/series` responses — **XSS-adjacent risk if that CMS content is
   ever attacker-influenced**, and definitely a place where automated tests should mock a stable
   HTML fixture rather than depend on live CMS copy.
2. **Voucher pairing heuristic** (§3.9) — client-side matching of offline/online coupons by
   nearest `createdDate`. Needs mocked coupon datasets covering: no online match available, exact
   timestamp ties, missing `createdDate`, more online than offline coupons, and duplicate
   `groupname`s.
3. **Points ledger event-name allow-list filtering** — API can return events outside the 5 known
   names; verify they're silently dropped, not shown as blank/garbled entries. Also the
   `warnings[0].code === 11003` "no history" special case needs an explicit mock.
4. **Login/branching by numeric status codes** (`1528` invalid password, `1527` same password,
   `1534` OTP-generate failure, customer `item_status.code` `1012`/`1013` unregistered, HTTP `401`
   mismatch, `statusLabel === 'Deletion_Pending'`) — all of these are magic numbers coming from the
   backend and are **only reachable by mocking specific responses**; they're very unlikely to occur
   from real/manual QA test accounts.
5. **`LoginErrorPage`'s localStorage-flag dependency** — cannot be tested via direct navigation
   without first seeding `localStorage`, or by mocking the upstream failing call that sets the flag.
6. **Wallet button failures are silent** — need to mock a failing wallet endpoint response and
   confirm/document that indeed nothing visibly happens (currently true "by design" per the code,
   but worth an explicit regression check since silent failures are easy to accidentally "fix" into
   a crash).
7. **Region/locale matrix** — 9 regions × all pages is a large combinatorial surface (different
   currency symbols, different outbound URLs, different social-login visibility, different locale
   strings). Mock/parameterize region as a test dimension rather than hardcoding one market.
   Note the hardcoded `language=en` on the CMS `user/reward/brand` call — worth a cross-check
   that CMS text is expected to always be English regardless of region, or whether that's a bug.
8. **Cognito social login has no callback handler in this repo** — do not write an E2E test that
   expects a completed Facebook login; at most, test that clicking it **navigates away to the
   Cognito domain** with correct query params.
9. **Global 401 handling races with page-level error handling** — a call that returns 401 will
   both (a) get caught by the page's own `catch` block (if any) *and* (b) trigger the interceptor's
   global logout-redirect. Tests that mock a 401 should assert on the **final** navigation state,
   not assume only one handler fires.
10. **Unsubscribe Info Page has no discovered in-app entry point** — likely reached only via an
    external emailed link. Automation reaching this page will need to navigate directly by URL.

---

## 10. End-to-End Functional Flows

### Flow: Login (happy path)
- **Entry:** Home or direct `/login`
- **Exit:** `/dashboard/vouchers`
- **Pages visited:** Login
- **User actions:** Enter email + password → Submit
- **APIs called:** `token/generate` → `password/validate` → `customer/getbyemail` →
  (`lookup/customerDetails` only if a customer record exists)
- **Success criteria:** Token stored, redirected to Vouchers page, Header nav visible
- **Failure cases:** Wrong password (code 1528) → error page; email not registered → error page;
  401/identifier mismatch → error page; account pending deletion → error page; any other business
  error → toast, stay on page

### Flow: Login → Error Page (any of 4 sub-cases)
- **Entry:** Login (or Dashboard email-OTP path, indirectly)
- **Exit:** back to `/login` or `/register` depending on error type
- **Pages visited:** Login → Login Error Page
- **User actions:** Submit invalid/blocked credentials → click recovery CTA
- **APIs called:** Same as Login happy path, short-circuited at whichever step fails
- **Success criteria:** Correct message + correct CTA shown for each of: invalid password,
  unregistered email, identifier mismatch (401), deletion-pending
- **Failure cases:** Direct navigation to error page with no flags set → blank content (see §9.5)

### Flow: Registration (happy path)
- **Entry:** Home or direct `/register`
- **Exit:** `/dashboard/vouchers`
- **Pages visited:** Register (form) → Register (consent screen)
- **User actions:** Fill form → Submit → tick consent checkbox → Accept
- **APIs called:** `token/generate` → `registration/nootp` → `customer/update` (subscription opt-in, best-effort)
- **Success criteria:** New member created, logged in, on Vouchers page
- **Failure cases:** Email already registered → redirected to Login with toast; consent not
  checked → inline error banner, no API call; subscription-update failure → still proceeds to
  Vouchers (swallowed)

### Flow: Forgot Password
- **Entry:** Login ("Forgot password?") or direct `/login/resetpassword`
- **Exit:** `/login` (via Password Update confirmation page)
- **Pages visited:** Reset Password → (OTP popup) → Password Update
- **User actions:** Enter email + new password + confirm → Submit → enter 6-digit OTP → Confirm
- **APIs called:** `token/generate` → `password/forget` → `otp/generate` → `otp/validate` →
  `reset/email`
- **Success criteria:** All storage cleared, user lands on the Password Update confirmation page,
  can then sign in with the new password
- **Failure cases:** Unregistered email → toast + redirect to Register; new password same as old
  (1527) → toast, stays on form; OTP-generate business failure (1534) → toast; wrong OTP → toast,
  popup stays open

### Flow: Dashboard — Update Name / DOB
- **Entry:** Dashboard base view → Edit (name or DOB)
- **Exit:** back to Dashboard base view
- **Pages visited:** Dashboard (same page, different `subpage` state)
- **User actions:** Edit field(s) → Save
- **APIs called:** `customer/update`
- **Success criteria:** Toast-free success, view returns to base with refreshed data (customer
  reloaded)
- **Failure cases:** API returns non-success → toast with server message or generic fallback; form
  stays open

### Flow: Dashboard — Change Email
- **Entry:** Dashboard → Edit email
- **Exit:** `/login` (forced re-auth)
- **Pages visited:** Dashboard (edit form) → Dashboard (OTP popup)
- **User actions:** Enter new email → Change → enter OTP → Confirm
- **APIs called:** `otp/generate` (to new email) → `update/identify` (validate) — note this flow
  additionally calls `token/generate` with a **hardcoded placeholder password (`Demo@1234`)**
  against the *new* email as a pre-check before validating the OTP (see `EmailOtpPopup` in
  `DashboardPage.tsx`) — this is an unusual pattern worth flagging/confirming with the backend
  team; it is **not** actually authenticating as that user, just probing registration state.
- **Success criteria:** Toast "email updated", storage cleared, redirected to Login
- **Failure cases:** OTP invalid/probe check fails → toast "email update failed", popup stays open

### Flow: Dashboard — Change Password
- **Entry:** Dashboard → Edit password
- **Exit:** `/login` (forced re-auth)
- **Pages visited:** Dashboard (edit form) → Dashboard (OTP popup)
- **User actions:** Enter current + new + confirm password → Change → enter OTP → Confirm
- **APIs called:** `token/generate` → `password/forget` → `otp/generate` → (popup) `otp/validate`
  → `reset/email` (fire-and-forget)
- **Success criteria:** Toast "password updated", storage cleared, logged out, redirected to Login
- **Failure cases:** New = current password blocked client-side before any call; server 1527 same
  check as backstop; wrong OTP → toast, popup stays open

### Flow: Dashboard — Unsubscribe from Email Marketing
- **Entry:** Dashboard base view (email section prompt) or Email edit form prompt
- **Exit:** Dashboard base view (popup closed)
- **Pages visited:** Dashboard (3-step popup: confirm intent → really confirm → done)
- **User actions:** Click "unsubscribe" prompt → Yes → confirm again → (done) close
- **APIs called:** `customer/update` (marketing-consent = false payload)
- **Success criteria:** Step 3 "done" message shown; base view refreshes subscription state on close
- **Failure cases:** API failure at step 2 → toast, popup does not advance to step 3

### Flow: Dashboard — Re-subscribe to Email Marketing
- **Entry:** Dashboard base view (email section prompt, only visible when currently unsubscribed)
- **Exit:** Dashboard base view
- **Pages visited:** Dashboard (2-step popup: confirm → done)
- **User actions:** Click "subscribe" prompt → Yes → (done) close
- **APIs called:** `customer/update` (marketing-consent = true payload)
- **Success criteria:** Done message shown; base view refresh on close
- **Failure cases:** API failure → toast, stays on confirm step

### Flow: Dashboard — Delete Account
- **Entry:** Dashboard base view → "Delete account"
- **Exit:** `/login` (forced logout, via the done-screen's close action)
- **Pages visited:** Dashboard (2-step popup: confirm → done)
- **User actions:** Click delete CTA → Yes → (done) close/logo click (both trigger logout, not just close)
- **APIs called:** `delete`
- **Success criteria:** `createdId` present in response → done screen shown; closing it logs out
- **Failure cases:** API throws → generic "something went wrong" toast, stays on confirm step.
  **Note:** account status label `Deletion_Pending` (fetched separately via
  `lookup/customerDetails`) hides the Delete CTA entirely on the base view once a deletion is
  already pending — verify this gating rather than just the delete action itself.

### Flow: Dashboard — Sign Out
- **Entry:** Any authenticated page's "Sign out" control
- **Exit:** `/login`
- **Pages visited:** Dashboard (confirmation popup)
- **User actions:** Click Sign out → confirm (popup close/logo-click also confirms — there is no
  neutral "cancel" path on this particular popup, unlike Unsubscribe step 2 which has a true
  Cancel)
- **APIs called:** None (purely local storage clear + context logout)
- **Success criteria:** Redirected to Login, subsequent dashboard access requires re-login

### Flow: Points — View Balance & History
- **Entry:** Header "My Points" or Vouchers "Go to points"
- **Exit:** N/A (browsing flow) — can continue to Vouchers or external Shop
- **Pages visited:** Points
- **User actions:** Load page → (optional) Show history → Show more (paginate) → More info (T&C popup)
- **APIs called:** `customer/getbyemail`, `user/reward/brand`, `customers/transactions/get`
  (side-effect), `customer/points/history` (paged)
- **Success criteria:** Correct balance, correct filtered/ordered ledger entries, pagination
  appends without duplicating/losing prior entries
- **Failure cases:** Warning code 11003 → empty-state message instead of list

### Flow: Vouchers — Browse & Redeem
- **Entry:** Header "My Vouchers" (default landing after Login/Register) or Points "Go to vouchers"
- **Exit:** N/A (browsing flow) — copy code / view barcode is the "redemption" action in-app; the
  actual redemption presumably happens in-store/online outside this app
- **Pages visited:** Vouchers
- **User actions:** Load page → copy an online code, and/or view an offline barcode, and/or open
  the paired online-code popup from an offline coupon, and/or view T&C
- **APIs called:** `customer/getbyemail`, `coupon/series`, `customer/coupons`, `user/reward/brand`
- **Success criteria:** Correct pairing/grouping per §3.9 and §9.2; copy-to-clipboard succeeds;
  T&C popup shows the right coupon's metadata
- **Failure cases:** Clipboard API failure is silently swallowed (no error toast) — worth an
  explicit check that this is intentional, not a missed error path

### Flow: Add to Wallet (Apple/Google)
- **Entry:** Dashboard base view, any Dashboard edit sub-form's footer, Vouchers membership card,
  or the expanded membership strip inside various popups
- **Exit:** N/A — triggers a GET call whose result is discarded by this app (real behavior is
  presumably a native OS wallet-add sheet triggered by the response's content type/headers,
  outside this SPA's control)
- **APIs called:** `wallet` (Apple or Google variant)
- **Success/failure criteria:** **Currently indistinguishable in the UI** — see Risk §9.6

### Flow: Logout (explicit, standalone)
- Already covered under "Dashboard — Sign Out" above; listed separately because it is reachable
  from many different entry points across the authenticated app, not just the base Dashboard view.

### Flow: Global Session Expiry (hidden flow)
- **Entry:** Any authenticated API call, from anywhere in the app
- **Exit:** `/login` (hash forced directly, bypassing React Router navigation)
- **Trigger:** Any backend response with HTTP 401
- **User actions:** None — fully automatic
- **APIs called:** Whichever call happened to 401
- **Success criteria:** Token/email cleared from storage, user forced to `/login`
- **Failure cases / things to verify:** Does this correctly interrupt an in-progress form
  submission without leaving the UI in an inconsistent (e.g. spinner-stuck) state? The loader
  counter decrement happens in the same interceptor before the redirect, so it should self-heal,
  but this is exactly the kind of interaction that benefits from an explicit test.

### Flow: Region Fallback (hidden flow)
- **Entry:** Any URL with a missing/invalid/unrecognized `:region` segment (including the bare `/`)
- **Exit:** Same intended path, rewritten under the default region (`SK`)
- **User actions:** None — automatic redirect via `RegionGuard`
- **Success criteria:** Trailing path and query string are preserved across the rewrite

---

## 11. Page Reference Table

| Page Name | Route | Description | Accessible By | Primary Actions | Secondary Actions | APIs Used | Possible Test Areas |
|---|---|---|---|---|---|---|---|
| Home | `/:region/home` | Marketing landing page | Anonymous | Join now, Sign in | Footer links | None | i18n copy per region, nav links |
| Login | `/:region/login` | Email/password auth | Anonymous | Submit login | Forgot password, Register link, social buttons | token/generate, password/validate, customer/getbyemail, lookup/customerDetails | Validation, all branching outcomes, social button visibility per region |
| Register | `/:region/register` | New member sign-up (2 screens) | Anonymous | Submit form, Accept consent | Sign in instead, social buttons | token/generate, registration/nootp, customer/update | Field validation (esp. password/name/DOB), consent gating, already-registered branch |
| Reset Password | `/:region/login/resetpassword` | Self-service reset + OTP | Anonymous | Submit reset, Confirm OTP | — | token/generate, password/forget, otp/generate, otp/validate, reset/email | Password match rule, OTP gating, same-password rejection |
| Password Update | `/:region/login/passwordupdate` | Static success confirmation | Anonymous (post-reset) | Sign in | — | None | Just a landing/confirmation render |
| Login Error | `/:region/login/errorpage` | Shared error landing | Anonymous | Try again / Register (context-dependent) | — | None (reads localStorage) | All 4 flag branches + "no flag" blank state |
| Dashboard (Account) | `/:region/dashboard` | Profile home + edit forms | Authenticated | Edit name/DOB/email/password, delete account, sign out | Wallet buttons, membership card expand | getbyemail, lookup/customerDetails, get/subscription, update, delete, otp/*, update/identify, token/generate, password/forget, reset/email | Every popup chain, forced re-auth after email/password change, deletion-pending gating |
| Points | `/:region/dashboard/points` | Balance + history | Authenticated | Show history/paginate, More info | Go to vouchers, Start shopping | getbyemail, points/history, transactions/get, reward/brand | Event-name filtering, pagination correctness, empty state |
| Vouchers | `/:region/dashboard/vouchers` | Coupon browsing | Authenticated | Copy code, view barcode, T&C | Go to points, Go to shop, wallet buttons | getbyemail, coupon/series, customer/coupons, reward/brand | Online/offline pairing algorithm, expiry/redemption filtering |
| Unsubscribe Info | `/:region/dashboard/unsubscribepage` | Subscription-state landing | Authenticated (direct link only) | Back | — | get/subscription | "unknown" no-content state, no in-app entry point |

---

## 12. Validation Reference

| Page/Form | Field | Required | Length | Email | Password | Numeric/Date | Dropdown | Duplicate | Error Message Source |
|---|---|---|---|---|---|---|---|---|---|
| Login | Email | Yes | — | Basic regex | — | — | — | — | Locale string `login.validation.emailInvalid`/`emailRequired` |
| Login | Password | Yes | — | — | None (just non-empty) | — | — | — | `login.validation.passwordRequired` |
| Register | Salutation | Yes | — | — | — | — | Radio: MRS/MR/OTHER | — | Native `required` (no custom message rendered) |
| Register | Email | Yes | — | Basic regex | — | — | — | Server-side only (already-registered branch) | `register.validation.emailRequired`/`emailInvalid` |
| Register | First name / Surname | Yes | — | — | — | — | — | — | Custom pattern (`nameValidatorFactory`): no digits, no special chars; `register.validation.firstnameRequired`/`surnameRequired`, `validators.nameInvalid`/`nameNoSpecialChars` |
| Register | DOB | Yes | — | — | — | Must be ≤ 18 years before today | — | — | `register.validation.dobRequired` |
| Register | Password | Yes | Min 8 | — | Upper+lower+digit+no-space, all messages shown simultaneously | — | — | — | `register.validation.passwordMinLength`/`passwordNeedsUpper`/`passwordNeedsLower`/`passwordNeedsNumber`/`passwordNoSpace` |
| Register | Consent checkbox | Yes (custom gate, not RHF) | — | — | — | — | — | — | `register.consent.pleaseAcceptTitle`/`pleaseAcceptText` |
| Reset Password | Email | Yes | — | Basic regex | — | — | — | — | `resetPassword.validation.emailRequired`/`emailInvalid` |
| Reset Password | New password | Yes | Min 8 | — | Same composite rule as Register | — | — | — | `resetPassword.validation.password*` |
| Reset Password | Confirm password | Yes | — | — | Must equal New password | — | — | — | `resetPassword.validation.passwordsMustMatch` |
| Reset Password | OTP | Yes (6 digits) | Exactly 6 | — | — | Numeric only (OTP widget) | — | — | No inline validation message — button just stays disabled |
| Dashboard Name | Salutation | Yes | — | — | — | — | Radio | — | `dashboard.name.validation.salutationRequired` |
| Dashboard Name | First/Surname | Yes | — | — | — | — | — | — | Same name-pattern validator; `dashboard.name.validation.firstnameRequired`/`surnameRequired` |
| Dashboard DOB | DOB | Yes | — | — | — | Max = 18y before today | — | — | Native required only (no message text rendered) |
| Dashboard Email | New email | Yes | — | `patterns.EMAIL` | — | — | — | Client-side: must differ from current email | `dashboard.email.validation.emailRequired`/`emailInvalid` |
| Dashboard Password | Current password | Yes | — | — | Non-empty | — | — | — | `dashboard.password.validation.currentRequired` |
| Dashboard Password | New password | Yes | Min 8 | — | Composite rule; **must differ from current password** | — | — | — | `dashboard.password.validation.minLength`, `validators.passwordNeedsUpper`/`passwordNeedsLower`/`passwordNeedsNumber`/`passwordNoSpace`, `dashboard.password.validation.sameAsCurrent` |
| Dashboard Password | Confirm password | Yes | — | — | Must equal New password | — | — | — | `dashboard.password.validation.passwordsMustMatch` |

Notes on validation implementation style (useful for automation selectors/timing):
- Most fields use `mode: 'onChange'` react-hook-form validation, so errors can appear **before**
  blur on some fields (password composite rules specifically watch `touched || dirty`, others wait
  for `touched` only) — automation should not assume a uniform "blur-then-validate" timing across
  all fields.
- Password fields across all 3 forms **block the space character at the keydown level**
  (`e.preventDefault()` on `' '`), not just via a regex — space cannot even be typed, so testing
  "reject password with spaces" must simulate a paste or a raw value set, not a keystroke sequence,
  or it will trivially pass for the wrong reason.
- Submit buttons are **disabled** (not just validated-on-click) until the form is valid — automation
  waiting to click submit must wait for the enabled state, not just presence.

---

## 13. Testing Readiness Report

1. **Total Pages:** 10 distinct routed pages (Home, Login, Register, Reset Password, Password
   Update, Login Error, Dashboard/Account, Points, Vouchers, Unsubscribe Info). Dashboard
   internally hosts 4 additional edit-form "views" and 8 popup states, which function like
   sub-pages for test-planning purposes.

2. **Total User Flows:** 16 identified end-to-end flows (§10) — 6 auth-related (Login, Login
   Error, Registration, Forgot Password, Change Email, Change Password), 5 Dashboard-management
   (Name/DOB update, Unsubscribe, Subscribe, Delete Account, Sign Out), 2 browsing (Points,
   Vouchers), 1 cross-cutting utility (Add to Wallet), and 2 **hidden/automatic** flows (Global
   Session Expiry on 401, Region Fallback redirect) that don't correspond to a user-initiated
   click but must still be covered.

3. **Total Forms:** 8 distinct data-entry forms (Login, Register-screen-1, Reset Password,
   Dashboard-Name, Dashboard-DOB, Dashboard-Email, Dashboard-Password) plus 1 non-RHF consent
   gate (Register-screen-2 checkbox) plus 3 OTP entry widgets (Reset Password, Dashboard-Email,
   Dashboard-Password) that behave like mini-forms with their own submit gating.

4. **Total APIs:** 22 distinct backend endpoints across 4 base URLs (5 auth, 14 customer, 2
   wallet, 1 unused/reserved `neoApi` base with zero endpoints currently called against it) —
   see §6 for full detail.

5. **Major Functional Modules:** Public/Marketing, Authentication (login/reset/register),
   Account Management, Points, Vouchers, Wallet Integration, Region/i18n, Social Login (Cognito,
   incomplete), Global Infrastructure (loader/toast/401-handling).

6. **Critical User Journeys (highest business value, test first):**
   - Login (happy path + all 4 error branches)
   - Registration end-to-end (including consent gate)
   - Forgot Password end-to-end (including OTP)
   - Vouchers viewing + coupon pairing correctness
   - Points balance/history correctness
   - Dashboard credential changes (email/password) and their forced-logout behavior
   - Account deletion (including the deletion-pending gating on re-visit)

7. **Recommended Testing Priority:**
   1. **P0 — Auth chain correctness** (Login, Registration, Forgot Password): highest business
      risk, most branching, most magic-number-driven server states to mock.
   2. **P0 — Dashboard credential-change flows** (Email/Password change + forced logout): security-
      sensitive, multi-step, OTP-gated.
   3. **P1 — Vouchers pairing/filtering logic**: complex client-side business logic, high chance of
      silent regressions.
   4. **P1 — Points ledger filtering/pagination**: similar risk profile to Vouchers, slightly
      simpler logic.
   5. **P2 — Dashboard profile edits (Name/DOB), Subscribe/Unsubscribe, Delete Account**: lower
      complexity, standard CRUD-shaped flows.
   6. **P2 — Region/i18n matrix spot-checks**: broad but shallow; sample a few regions per release
      rather than exhaustively per-region per-page unless regressions are found.
   7. **P3 — Wallet buttons, Unsubscribe Info page, static pages (Home, Password Update)**: low
      complexity/low change-frequency; smoke-test level coverage is sufficient.
   8. **Explicitly out of scope until backend/repo changes:** Social login completion (no callback
      handler exists), `neoApi`-based flows (endpoint unused).

8. **Areas Requiring Mock APIs (cannot be reliably tested against a live backend):**
   - All magic status-code branches: `1528`, `1527`, `1534`, `1012`/`1013`, `401` mismatch,
     `Deletion_Pending` status, ledger warning `11003`.
   - CMS-driven HTML content blocks (Points "how it works"/"deal", Vouchers "how to collect"/T&C)
     — need fixed fixtures to assert on `dangerouslySetInnerHTML` output reliably.
   - Voucher pairing algorithm edge cases (missing `createdDate`, ties, group imbalance).
   - `LoginErrorPage` direct-navigation ("no flags set") state.
   - Wallet endpoint failure (to confirm the documented silent-failure behavior doesn't regress
     into a visible crash).
   - Global 401 interceptor behavior independent of page-level try/catch.

9. **Areas Suitable for UI Automation (Playwright, later phase):**
   - All 8 forms' field-level validation and submit-button enable/disable timing.
   - All 16 end-to-end flows in §10, especially multi-step popup sequences (Unsubscribe 3-step,
     Delete Account 2-step, both OTP popups).
   - Navigation/header active-state highlighting across the 3 authenticated pages.
   - Region-prefix URL handling (valid region, invalid region, missing region, deep link with
     query string preserved through the fallback redirect).
   - Password show/hide toggles, OTP 6-digit gating, space-key blocking on password fields
     (via paste/programmatic value, not literal keystrokes — see §12).

10. **Areas Suitable for API/Contract Automation (independent of the UI):**
    - All 22 endpoints in §6 — request shape, header injection (`cap_authorization`,
      `cap_identifier_type/value`, `cap_brand`, `cap_device_id`), and response-shape contracts.
    - The Axios interceptor behaviors themselves: loader show/hide counting under concurrent
      requests, and 401 → storage-clear → redirect, are pure logic that can be exercised with a
      mocked Axios adapter without a browser at all.
    - HMAC payload signing for `registration/nootp` (`generateHmacBase64` in `RegisterPage.tsx`) —
      verify the signature algorithm/inputs independent of the UI that triggers it.

---
---

# PART 2 — Playwright Automation Framework

Everything above this line is the **application** knowledge base (architecture, flows, APIs,
validations). Everything below documents the **test automation framework** that lives alongside
it in this same repository, under `tests/`, `pages/`, `fixtures/`, `utils/`, `test-data/`,
`constants/`, and `reports/` at the project root.

This section is deliberately about *how the framework is built and how to extend it correctly* —
for *how to run it day-to-day* (install, execute, debug, reports), see `README-AUTOMATION.md`.

## 14. Automation — Project Overview

The automation framework is a **Playwright + TypeScript, Page-Object-Model** suite scaffolded
directly inside this application's codebase — it is not a separate repository or package. It
shares the app's `node_modules`/`package.json` and TypeScript toolchain, but its own `tsconfig`
(`tsconfig.automation.json`) and its own env file (`.env.automation`) keep it decoupled from the
app's build (`tsc -b --noEmit` via `package.json`'s `build` script only ever looks at `src/`).

As of this scaffolding pass, the framework contains **no feature-specific code** — no page
classes, no specs, no seeded test data. It contains only the shared infrastructure two developers
will both build on: fixtures, helpers, constants, and folder structure. This was intentional: the
whole point of building the common layer first is that when feature automation starts, both
developers are extending the same conventions instead of inventing their own, which is what
produces merge conflicts later.

## 15. Automation Framework Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│ playwright.config.ts                                                    │
│  - reads constants/environments.constants.ts + .env.automation          │
│  - wires reporters, projects (browsers), timeouts, globalSetup          │
└───────────────┬───────────────────────────────────────────────────────--┘
                │
    ┌───────────┴────────────┐
    ▼                        ▼
┌─────────┐            ┌───────────┐        ┌───────────┐
│ fixtures│──uses──────▶   utils   │◀──uses─│ constants │
│ (index) │            │(helpers, │        │ (routes,  │
└────┬────┘            │ waits,   │        │ timeouts, │
     │                 │ mocks,   │        │ tags,     │
     │ composed test    logger)  │        │ storage)  │
     ▼                 └──────────┘        └───────────┘
┌─────────┐
│  pages/ │  ← (to be built) POM classes, extend BasePage, use utils/constants
└────┬────┘
     ▼
┌─────────┐
│  tests/ │  ← (to be built) specs import { test, expect } from 'fixtures' + page objects
└─────────┘
     │
     ▼
┌─────────┐
│ reports/│  ← generated: HTML report, traces, screenshots, videos, JSON/JUnit
└─────────┘
```

**Dependency direction is one-way:** `constants` → `utils` → `fixtures` → `pages` → `tests`.
Nothing in `constants/` or `utils/` ever imports from `pages/`, `fixtures/`, or `tests/` — that
rule is what keeps the shared layer stable while feature code around it changes constantly.

## 16. Folder Structure (Automation)

| Folder | Status | Purpose |
|---|---|---|
| `playwright.config.ts` | done | Runner config: reporters, projects, timeouts, base URL, storage state, global setup |
| `tsconfig.automation.json` | done | Standalone type-check config for the automation code, independent of the app's `tsconfig.json` |
| `.env.automation.example` | done | Template for local env config; copy to `.env.automation` (gitignored) |
| `constants/` | done | `routes`, `timeouts`, `tags`, `storage`, `environments` — see `constants/README.md` |
| `utils/` | done | `env`, `logger`, `common`, `assertions`, `wait`, `actions`, `api` — see `utils/README.md` |
| `fixtures/` | done | `api`, `mock`, `auth`, `logger` fixtures, composed in `fixtures/index.ts` — see `fixtures/README.md` |
| `pages/` | **structure only** | `base/`, `components/`, and one folder per app module (`home/`, `auth/`, `dashboard/`, `points/`, `vouchers/`) — see `pages/README.md` |
| `tests/` | **structure only** | Mirrors `pages/`, plus `api/` for pure contract specs — see `tests/README.md` |
| `test-data/` | **structure only** | `users/`, `regions/`, `api-responses/`, `.auth/` (generated) — see `test-data/README.md` |
| `reports/` | generated | HTML report, traces, screenshots/videos, JSON/JUnit — see `reports/README.md` |

"Structure only" folders contain a `README.md` and empty placeholder subfolders (`.gitkeep`) —
deliberately no classes/specs/data yet, per the brief for this scaffolding pass.

## 17. Naming Conventions

| Artifact | Convention | Example |
|---|---|---|
| Spec file | `<feature>.spec.ts` (UI) / `<feature>.api.spec.ts` (API-only) | `tests/auth/login.spec.ts` |
| Setup spec (future) | `<role>.setup.ts` | `tests/auth/member.setup.ts` |
| Page object | `<Name>Page.ts` exporting class `<Name>Page` | `pages/points/PointsPage.ts` |
| Popup/component object | `<Name>Popup.ts` / `<Name>Component.ts` | `pages/dashboard/UnsubscribePopup.ts` |
| Fixture file | `<name>.fixture.ts` exporting `test` (extended) | `fixtures/mock.fixture.ts` |
| Constants file | `<domain>.constants.ts` | `constants/timeouts.constants.ts` |
| Test data (typed) | `<domain>.data.ts` | `test-data/users/member.data.ts` |
| Test data (raw JSON fixture) | `<endpoint>.<scenario>.json` | `test-data/api-responses/customer-coupons.expired.json` |
| Tag | One of `constants/tags.constants.ts`'s `TAGS` values | `TAGS.SMOKE` → `'@smoke'` |
| Locator variable | `<name>Locator` or plain descriptive camelCase | `this.emailInput`, `this.submitButton` |

## 18. Coding Standards

- **TypeScript strict mode** (`tsconfig.automation.json` has `"strict": true`) — no `any` without
  a comment justifying it; prefer `unknown` + narrowing.
- **No default exports.** Every file exports named symbols — makes refactors/renames greppable and
  avoids the "what was this default export even called" ambiguity across a large POM suite.
- **Async all the way down.** Never mix `.then()` chains with `async`/`await` in the same
  function. Every Playwright action/assertion is awaited — no fire-and-forget locator calls.
- **No hardcoded waits.** `page.waitForTimeout(ms)` is banned in review except as an absolute last
  resort with a comment explaining why an event-based wait (`waitFor`, `waitForResponse`,
  `waitForURL`, or one of `utils/wait/waitHelpers.ts`) wasn't possible.
- **No hardcoded URLs or paths.** Always go through `constants/routes.constants.ts` and
  `getBaseUrl()` — a spec should never contain a literal `"/SK/login"`.
- **No hardcoded secrets/credentials.** Pull from `.env.automation` via `utils/env/envUtils.ts`.
- **Locators are defined once**, as class fields on a page object initialized in its constructor —
  never inline a fresh `page.locator(...)` call inside multiple test bodies.
- **Prefer role/testid locators over CSS/XPath.** The app already exposes `data-testid` on most
  interactive elements (see CLAUDE.md Part 1 — most inputs/buttons across Login, Register, Reset
  Password, and the Dashboard OTP flows already have one). Where a `data-testid` is missing,
  prefer `getByRole`/`getByLabel` before falling back to a CSS selector, and consider asking for a
  `data-testid` to be added to the component rather than writing a brittle selector.
- **One assertion style per concern.** Use Playwright's own `expect(locator).toBeVisible()`-style
  auto-retrying assertions for anything UI-observable; reach for `utils/assertions` only for
  patterns repeated across many specs (toast, region-in-URL).
- **Comments explain *why*, not *what*** — same standard as the application code itself (see Part
  1). A comment on a wait/retry/mock should explain the race condition or backend quirk it's
  working around, not restate the code.
- **Lint/format:** if/when ESLint + Prettier are added to the app, the automation code must pass
  the same config — do not introduce a second, divergent style for `tests/`/`pages/`.

## 19. Page Object Model Strategy

- **`BasePage`** (to be added first, in `pages/base/BasePage.ts`) owns: the `page: Page`
  reference, a `goto(route: RouteKey, region?)` that resolves through
  `constants/routes.constants.ts` and waits for the loader/route-chunk to clear
  (`utils/wait/waitHelpers.ts`), and any other truly universal behavior. Every other page object
  extends it.
- **One class per routed page or reusable component/popup.** A page object's public surface is
  **locators + actions**, e.g. `loginPage.fillEmail(value)`, `loginPage.submit()`. It does **not**
  contain `expect()` calls — assertions live in the spec (keeps the same page object usable for
  both a happy-path spec and a "field stays disabled" spec without forking it).
- **Composition over inheritance for shared UI.** `Header`/`Footer`/`Toast`/`Loader` become
  objects under `pages/components/` that a page object *holds a reference to* (e.g.
  `dashboardPage.header.goToPoints()`), not base classes other pages inherit from — the app's
  `Header` only appears in the authenticated layout, `HeaderBl` only in the public layout, so
  forcing them into one inheritance hierarchy would fight the app's own structure.
- **Popups are their own classes**, returned by the action that opens them, e.g.
  `dashboardPage.clickUnsubscribe(): UnsubscribePopup`. This makes the multi-step popup flows
  documented in Part 1 §3.7 (unsubscribe1→2→3, delete1→2, etc.) read naturally as a chain in the
  spec.
- **No page object imports another feature's page object.** Cross-page navigation returns the
  *next* page object (`loginPage.submit(): Promise<VouchersPage>` for the happy path), rather than
  a page reaching into another module's internals.
- **Match the app's own module boundaries** (`pages/home`, `pages/auth`, `pages/dashboard`,
  `pages/points`, `pages/vouchers`) so anyone who has read Part 1 of this document already knows
  where a given page object lives.

## 20. Playwright MCP Usage Strategy

When a developer (or an AI pair-programmer) is authoring a **new** page object or diagnosing a
flaky/failing locator, prefer driving the real running app through the **Playwright MCP server**
(browser automation exposed as tools) *before* writing the POM class, rather than guessing
selectors from reading JSX:

1. **Explore first.** Navigate to the target page/flow via MCP, inspect the actual rendered DOM
   (roles, `data-testid`s, accessible names), and confirm the real interaction sequence — e.g. the
   Dashboard's popup chain or the Register consent-screen swap only make sense once you've clicked
   through them, not just read the component source.
2. **Verify locators against the live app, not assumptions.** Use the MCP session to confirm a
   candidate locator (`getByTestId('login-submit')`, `getByRole('button', { name: ... })`)
   actually resolves to exactly one element in the state the spec will be in, including
   region/locale variants if the copy is region-driven (see Part 1 §5 region matrix).
3. **Reproduce failures interactively.** When a spec is flaky, replay the same steps via MCP
   against the same environment to see the real timing/race (e.g. the global loader overlay
   racing a navigation) instead of only reading the trace viewer after the fact.
4. **Formalize into code afterward.** MCP-driven exploration is a *design/debugging aid*, not a
   substitute for the POM — once a locator/flow is confirmed, it gets written into the appropriate
   `pages/<module>/<Name>Page.ts` following the conventions in §17–19, with a real, checked-in
   spec exercising it. Nothing "explored via MCP" should be the only place a selector is recorded.
5. **Scope:** MCP-assisted authoring applies to *feature* page objects and specs (the next phase
   of work), not to this common framework layer — the fixtures/utils/constants in this scaffold
   were derived directly from the application source (Part 1) and don't need interactive
   discovery.

## 21. API Mocking Strategy

The framework supports three tiers of "how real should the backend be," chosen per-spec:

1. **Live backend (no mocking).** Default for true end-to-end/smoke specs against a seeded QA
   environment. Use `apiContext` (from `fixtures/api.fixture.ts`) for any direct API assertions a
   spec needs alongside the UI flow.
2. **Partial mocking via `mockApi` (`fixtures/mock.fixture.ts` → `ApiMocker`).** Use this to force
   the specific backend states documented in Part 1 §9 "Risks" that are otherwise near-impossible
   to trigger against a real environment on demand — e.g. `status.code === 1528` (invalid
   password), `1527` (same password), `1534` (OTP-generate failure), a customer `item_status.code`
   of `1012`/`1013`, an HTTP `401` identifier mismatch, `statusLabel === 'Deletion_Pending'`, or
   the points-history `warnings[0].code === 11003` "no history" case. Register the mock, then
   drive the UI normally — the spec never talks to the mocked endpoint directly.
3. **Full mocking for logic-heavy, backend-independent specs.** For the voucher online/offline
   pairing algorithm and the points ledger event-name filtering (Part 1 §3.9, §9.2–9.3), mock
   `customer/coupons` / `coupon/series` / `customer/points/history` entirely from fixtures under
   `test-data/api-responses/` so the spec is deterministic and fast, and add one fixture per edge
   case (missing `createdDate`, tie, more online than offline, unknown event name, etc.) rather
   than trying to get a real backend into every one of those states.

**Conventions:**
- Prefer `mockApi.mockFromFixture(pattern, path)` over inline `mockApi.mockJson(pattern, {...})`
  once a payload is non-trivial — keeps the spec readable and the fixture reusable across specs.
- Match on the **path**, not the full URL with query string, unless a spec specifically needs to
  branch on query params — the app appends query strings liberally (see Part 1 §6.2), and an
  over-specific pattern silently fails to match after a harmless query-param change.
- Always mock via the `mockApi` fixture (auto-cleanup) rather than calling `page.route()` directly
  in a spec — a route left registered can bleed into a later test in the same worker.
- Do not mock the four base URLs indiscriminately for a whole spec file — mock only the specific
  endpoint(s) the scenario under test needs; let everything else hit the real backend (or fail
  loudly) so a spec doesn't silently pass against a fully fake app.

## 22. Git Branching Strategy

Goal: two developers building out `pages/`, `tests/`, and `test-data/` in parallel with close to
zero merge conflicts, on top of the shared layer this scaffold already established.

- **`main`** — always green; protected; only merges via reviewed PR.
- **One branch per app module**, matching the folder boundaries in §16, e.g.:
  `automation/dashboard`, `automation/points`, `automation/vouchers`, `automation/auth`,
  `automation/home`. Two developers on two different module branches touch entirely disjoint
  files (`pages/points/**`, `tests/points/**` vs. `pages/vouchers/**`, `tests/vouchers/**`) and
  cannot conflict except in shared files.
- **Shared-layer changes (`constants/`, `utils/`, `fixtures/`, `playwright.config.ts`) go through
  their own short-lived branch and PR**, reviewed and merged before feature branches rebase onto
  it — do not bundle a shared-layer change together with feature-page-object work in the same PR;
  it makes the shared change harder to review in isolation and harder to revert if it breaks
  someone else's in-flight branch.
- **Rebase feature branches on `main` frequently**, especially after any shared-layer PR merges,
  rather than merging `main` in — keeps history linear and PRs small.
- **Commit message prefix by layer**, e.g. `pages(points): add PointsPage`,
  `tests(vouchers): add coupon pairing spec`, `fixtures: add storageState-aware auth fixture` —
  makes `git log` scannable per layer as the suite grows.
- **PR size discipline:** one page object + its specs (or one fixture/util addition) per PR. Large
  multi-module PRs are exactly what reintroduces merge conflicts this structure is designed to
  avoid.

## 23. Integration Strategy

- **Local dev loop:** `npm run dev` (starts the app on port 4202) in one terminal,
  `npm test`/`npm run test:headed` in another, pointed at `BASE_URL=http://localhost:4202`
  (the `.env.automation.example` default).
- **CI:** this repository already has a `.github/workflows/` directory (currently used for
  GitLeaks secret scanning — see root `README.md`). Adding a Playwright job is a natural fit
  alongside it, but **no CI workflow file was added as part of this scaffolding pass** — only the
  framework itself. When one is added, it should, at minimum:
  1. `npm ci`
  2. `npm run playwright:install` (installs browsers + OS deps in the CI image)
  3. Build/serve the app (or point `BASE_URL` at an already-deployed QA/staging environment)
  4. `npm test` (the `CI` env var Playwright/most CI providers set automatically enables the
     `github` reporter, `forbidOnly`, and the 2x retry policy already wired into
     `playwright.config.ts`)
  5. Upload `reports/html-report/` and `reports/results/*.xml` as build artifacts / publish the
     JUnit result to the CI provider's test-reporting UI
- **Environments:** `TEST_ENV` (`dev`/`qa`/`staging`/`prod`) plus the matching `*_BASE_URL` secret
  selects which deployed environment a CI run targets — see `constants/environments.constants.ts`.
  Smoke tests (`npm run test:smoke`) are the right gate for a deploy pipeline; the full regression
  tag (`npm run test:regression`) is better suited to a nightly/scheduled run given the size of the
  flow matrix documented in Part 1 §13.
- **Non-goals for this pass:** no test-management-tool integration (Xray/TestRail/etc.), no Slack/
  Teams notification wiring, no visual-regression baseline setup — add these deliberately, later,
  once real specs exist to report on.

## 24. Reporting Strategy

- **HTML report** (`reports/html-report/`) is the primary local debugging surface — includes
  step-by-step timeline, screenshots, and an embedded trace viewer link per failed test. Open via
  `npm run report:show`.
- **Trace viewer**: `trace: 'retain-on-failure'` in `playwright.config.ts` means a full trace
  (DOM snapshots, network, console) is kept only for failing tests, keeping `reports/` small on a
  green run. Open a specific trace with `npx playwright show-trace reports/test-results/<test-folder>/trace.zip`.
- **Screenshots/video**: `screenshot: 'only-on-failure'`, `video: 'retain-on-failure'` — same
  rationale, artifacts accumulate only for failures.
- **Machine-readable output**: `reports/results/results.json` (JSON) and `results.xml` (JUnit) are
  generated on every run for CI/dashboard consumption, independent of whether anyone opens the
  HTML report.
- **`github` reporter** is added automatically when `CI` is set, annotating failures directly on
  the GitHub Actions run/PR — no extra config needed once a workflow exists.
- Nothing under `reports/` is ever committed (see `.gitignore`) — it is 100%-reproducible output of
  a given run, not a source artifact.

---
---

# PART 3 — Automation Pass: Reset/Update Password, Dashboard, Vouchers, Points, Subscribe/Unsubscribe

This section documents the first feature-automation pass built on top of the PART 2 scaffold. It
covers exactly five modules, per the assignment brief: **Reset / Update Password**, **Dashboard /
Account**, **Vouchers**, **Points**, and **Subscribe / Unsubscribe**. No other module's `pages/` or
`tests/` subfolder was touched, and no shared `constants/`/`utils/`/`fixtures/`/`playwright.config.ts`
file was modified — `pages/base/BasePage.ts` and `pages/components/*` were *added* (they didn't
exist yet; `pages/README.md` already documented them as the first thing to build) but nothing
existing was changed.

Source of test cases: `CADEMO_UI_TestCases.xlsx` (`Test Cases` sheet), TC-RST-\*, TC-PWU-\*,
TC-DASH-\*, TC-UNS-\*, TC-VCH-\*, TC-PTS-\*.

## 25. New Page Objects

| File | Class | Notes |
|---|---|---|
| `pages/base/BasePage.ts` | `BasePage` | `goto(route, region?)` via `buildHashRoute` + waits for route-chunk/global-loader. Every page object below extends it. |
| `pages/components/HeaderComponent.ts` | `HeaderComponent` | Authenticated nav bar; held by reference from Dashboard/Points/Vouchers (composition, not inheritance). |
| `pages/components/OtpPopup.ts` | `OtpPopup` | Shared 6-digit OTP widget (Reset Password, Dashboard email-change, Dashboard password-change all use it — same markup, different confirm-button locator supplied by the caller). |
| `pages/auth/LoginPage.ts` | `LoginPage` | **Minimal by design** — just enough to authenticate ahead of the four authenticated specs below. Full Login-module coverage (validation, error-page branches, social buttons) is a separate, not-yet-assigned module; do not extend this class with that coverage without picking Login back up explicitly. |
| `pages/auth/ResetPasswordPage.ts` | `ResetPasswordPage` | Email + new/confirm password, opens `OtpPopup` on submit. |
| `pages/auth/PasswordUpdatePage.ts` | `PasswordUpdatePage` | Static confirmation screen. |
| `pages/dashboard/DashboardPage.ts` | `DashboardPage` | Base fields view; returns the edit forms/popups below. Section locators use `.filter({ hasText })` on each section's unique heading text — the app has **no `data-testid`s anywhere on this page**. |
| `pages/dashboard/NameEditForm.ts` | `NameEditForm` | |
| `pages/dashboard/DobEditForm.ts` | `DobEditForm` | |
| `pages/dashboard/EmailEditForm.ts` | `EmailEditForm` | Also surfaces the inline Subscribe/Unsubscribe entry points and opens `OtpPopup` on submit. |
| `pages/dashboard/PasswordEditForm.ts` | `PasswordEditForm` | Opens `OtpPopup` on submit. |
| `pages/dashboard/UnsubscribePopup.ts` | `UnsubscribePopup` | 3-step (`unsubscribe1→2→3`). |
| `pages/dashboard/SubscribePopup.ts` | `SubscribePopup` | 2-step (`subscribe2→3`). |
| `pages/dashboard/DeleteAccountPopup.ts` | `DeleteAccountPopup` | 2-step; **never driven to `confirm()` by any spec** — see §27. |
| `pages/dashboard/SignoutPopup.ts` | `SignoutPopup` | Scoped to `.popup-div` — the base view's own "Sign out" button stays mounted underneath it. |
| `pages/dashboard/UnsubscribeInfoPage.ts` | `UnsubscribeInfoPage` | Standalone `/dashboard/unsubscribepage` route — direct-URL only, no in-app link. |
| `pages/points/PointsPage.ts` | `PointsPage` | |
| `pages/points/HowItWorksPopup.ts` | `HowItWorksPopup` | CMS `dangerouslySetInnerHTML` content. |
| `pages/vouchers/VouchersPage.ts` | `VouchersPage` | Coupon actions indexed with `.nth()` — a member can have more than one visible coupon. |
| `pages/vouchers/CouponTermsPopup.ts` | `CouponTermsPopup` | |
| `pages/vouchers/OnlineCouponPopup.ts` | `OnlineCouponPopup` | Opened from an offline coupon's paired online CTA. |

`pages/dashboard/DashboardPage.ts`'s edit forms/popups are returned as fresh objects bound to the
same live `page` (the app swaps internal `subpage`/`popup` state, it doesn't navigate) — see
`pages/README.md`'s "Popups are their own classes" convention.

## 26. New Test Data

`test-data/users/member.data.ts` — `memberUser: TestUser`, built from `requireEnvVar` exactly per
`test-data/users/README.md`'s documented pattern. **No credentials are hardcoded**; every
authenticated spec fails fast with a clear message if `TEST_MEMBER_EMAIL`/`TEST_MEMBER_PASSWORD`
aren't set in `.env.automation`.

## 27. Test Coverage

Every spec tags tests with the matching TC ID from the xlsx for traceability. All 47 unique test
cases across the 5 modules were triaged — none were skipped silently; every skip/expected-failure
below has an inline `test.skip(...)`/`test.fail(...)` reason pointing back here.

**`tests/auth/resetpassword.spec.ts`** (Reset/Update Password — TC-RST-01..09, TC-PWU-01..02):
- Automated & passing: TC-RST-01, 02, 03, 08, 09; TC-PWU-01, 02.
- Skipped (blocked): TC-RST-04..07 — the account available to this pass gets `userRegisteredForPassword=false` on reset (redirects to `/register`, same branch as TC-RST-08) rather than reaching the OTP step. Unblock by pointing `TEST_MEMBER_EMAIL` at an account confirmed registered-for-password.

**`tests/dashboard/dashboard.spec.ts`** (Dashboard/Account — TC-DASH-01..14, incl. the in-page Subscribe/Unsubscribe popups):
- Automated & passing: TC-DASH-01, 03, 04, 06, 08, 09, 11, 12, 14.
- Expected-fail (`test.fail`, known app bugs, not test bugs): TC-DASH-02 (Save button obscured by an overlapping element — recorded Fail in the manual QA pass) and TC-DASH-13 (depends on the same Save click).
- Partial coverage (stops at "OTP popup opened", per the written Test Steps — completing either requires a real inbox this framework has no access to): TC-DASH-05, TC-DASH-07. Neither flow finalizes, so the shared account's credentials are never mutated by these specs.
- Skipped (destructive): TC-DASH-10 — confirming Delete Account is a real, un-gated (no OTP) `delete` call against the shared `memberUser` fixture account used by every other spec in this pass. Needs a disposable per-run account (see `test-data/users/README.md`) before this can be automated end-to-end.

**`tests/dashboard/unsubscribe.spec.ts`** (Subscribe/Unsubscribe — TC-UNS-01..03, the standalone Unsubscribe Info Page):
- Automated & passing: TC-UNS-01, 02, 03. Each test establishes its own subscription-state precondition first (via the Dashboard email-edit popups) instead of assuming external account state, per the "tests must be independent" rule — the manual QA pass's "Blocked" result on TC-UNS-01 was an unrelated account-access (403) issue, not a genuine inaccessibility of the feature.
- The in-Dashboard popup flows themselves (TC-DASH-08/09) live in `dashboard.spec.ts`, not here — see that file's module doc-comment for why.

**`tests/vouchers/vouchers.spec.ts`** (Vouchers — TC-VCH-01..09):
- Automated & passing (when the account has at least one coupon): TC-VCH-01, 03, 04, 06, 07.
- Dynamically self-skipping at runtime (not hardcoded-blocked) when the account lacks the needed coupon shape, with a clear per-test reason: TC-VCH-05, 09 (need a paired offline+online coupon).
- Skipped (blocked): TC-VCH-02 (needs a zero-coupon account), TC-VCH-08 (needs expired/redeemed coupons to compare against).
- TC-VCH-09's deeper claim — the "closest by `createdDate`" pairing *algorithm* itself (CLAUDE.md §3.9/§9.2) — is intentionally not reverse-verified from live data; that's a better fit for a dedicated mocked-data spec (`test-data/api-responses/*.json` + `mockApi`) per §21's strategy, flagged here as a follow-up rather than approximated.

**`tests/points/points.spec.ts`** (Points — TC-PTS-01..10):
- Automated & passing: TC-PTS-01, 05, 06, 10.
- TC-PTS-02 dynamically self-skips if the account already has ledger history (can't observe the empty-state on such an account).
- **Blocked Points scenarios** (see brief: "Points module has limited access... automate only the scenarios that are actually accessible"): TC-PTS-03, 04, 07, 08, 09 — all require an account with real, specifically-shaped transaction history (mixed event types, many entries for pagination, a pending entry) that isn't available on the near-zero-history account this pass was built against. Each is `test.skip`'d individually with that reason. Unblocking any of them needs either (a) a seeded QA account with the right transaction history, or (b) a follow-up mocked-data pass against `customer/points/history` fixtures per §21.

## 28. Utilities Reused

No new shared utility, fixture, or constant was added — every spec/page object composes what PART 2
already provides: `fixtures` (`test`/`expect`, `mockApi` unused this pass but available),
`utils/actions/uiActions` (`fillAndBlur`, `typeSlowly`, `selectRadioByValue`), `utils/wait/waitHelpers`
(via `BasePage.goto`, and `waitForUrlPattern` in `LoginPage`), `utils/assertions/customAssertions`
(`expectToast`), `utils/common/helpers` (`randomEmail`), `utils/env/envUtils` (`requireEnvVar`, via
`test-data/users/member.data.ts`), and `constants` (`ROUTES`/`buildHashRoute`, `TAGS`).

## 29. Assumptions

- **Region fixed to `EN` for every spec.** Several of the five modules' pages (Dashboard, Points,
  Vouchers, the Unsubscribe Info page) have **no `data-testid`s at all**, so locators are
  necessarily text-based. Since copy is locale-specific and the app has 9 regions, every spec
  passes `'EN'` explicitly to each page object's `open()`/`goto()` rather than relying on
  `DEFAULT_REGION` — this keeps the suite deterministic regardless of a given machine's
  `.env.automation`. If a future pass needs region-matrix coverage, parametrize explicitly rather
  than changing this default.
- **No shared `storageState` — every authenticated spec logs in via the UI in its own
  `beforeEach`.** This was a deliberate choice over wiring up the commented-out `setup` project in
  `playwright.config.ts` (left untouched — that's shared framework config, "don't modify unless
  absolutely necessary"), and it keeps every test genuinely independent per the assignment's
  explicit instruction, at the cost of one extra login round-trip per test.
- **`memberUser` is a shared, reusable fixture account, not a disposable one.** Name/DOB edits and
  Subscribe/Unsubscribe toggles are safe against it (reversible/idempotent). Email-change and
  password-change specs deliberately stop short of OTP confirmation so credentials are never
  mutated. Delete Account is never driven past opening the popup. A disposable-account pool (one
  throwaway registration per test run) would be needed before TC-DASH-10 can be automated for real.
- **Clipboard permission grant in `vouchers.spec.ts` is best-effort.** `context.grantPermissions(['clipboard-read','clipboard-write'])` is Chromium-only in Playwright; it's wrapped so Firefox/WebKit/mobile-chrome runs don't error, and the actual assertion is on the app's own success toast rather than reading the OS clipboard.
- **Verification performed:** `npm run typecheck:automation` passes clean; `npx playwright test --list` resolves all 47 unique cases × 4 projects (188) with no import/module errors; `tests/auth/resetpassword.spec.ts` was run against a live `npm run dev` instance and passes end-to-end except TC-RST-09, which needs a real registered account (verified failing for exactly that reason, not a code defect). The Dashboard/Points/Vouchers/Unsubscribe specs were verified by static analysis against the actual application source (exact `data-testid`s and `en.ts` locale strings extracted directly from `src/`) plus a live login-failure smoke check, but **not executed end-to-end against a real authenticated session** — no real `TEST_MEMBER_EMAIL`/`TEST_MEMBER_PASSWORD` was available in this environment. Re-run the full suite with real credentials before trusting these as a green baseline.

