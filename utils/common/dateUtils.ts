/**
 * Date helpers mirroring the app's own conventions (`src/utils/dateHelpers.ts`): ISO
 * (`YYYY-MM-DD`) for API payloads / `<input type="date">`, and `DD.MM.YYYY` / `DD/MM/YYYY` for
 * display fields. Deliberately dependency-free (no `dayjs`) so the automation framework's
 * dependency tree stays independent of the application's.
 */

const pad = (n: number): string => String(n).padStart(2, '0');

export function toIsoDate(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function toDisplayDate(date: Date, separator: '.' | '/' = '.'): string {
  return `${pad(date.getDate())}${separator}${pad(date.getMonth() + 1)}${separator}${date.getFullYear()}`;
}

/** e.g. `yearsAgo(18)` — useful for the app's DOB age-gate (Register / Dashboard DOB forms
 * require the member to be 18+; see CLAUDE.md → Validation Reference). */
export function yearsAgo(years: number, from: Date = new Date()): Date {
  const result = new Date(from);
  result.setFullYear(result.getFullYear() - years);
  return result;
}

export function daysAgo(days: number, from: Date = new Date()): Date {
  const result = new Date(from);
  result.setDate(result.getDate() - days);
  return result;
}
