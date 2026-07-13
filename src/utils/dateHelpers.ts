import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

export const DATE_DISPLAY = 'DD.MM.YYYY';
export const DATE_API = 'YYYY-MM-DD';

export function formatDate(value: string | Date | undefined | null, fmt = DATE_DISPLAY): string {
  if (!value) return '';
  const d = dayjs(value);
  return d.isValid() ? d.format(fmt) : '';
}

export function parseDate(input: string, fmt = DATE_DISPLAY): Date | null {
  const d = dayjs(input, fmt, true);
  return d.isValid() ? d.toDate() : null;
}

export function toApiDate(input: string | Date | null | undefined): string {
  if (!input) return '';
  const d = dayjs(input);
  return d.isValid() ? d.format(DATE_API) : '';
}
