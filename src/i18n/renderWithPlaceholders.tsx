import type { ReactNode } from 'react';

/**
 * Splits a translated string containing `{name}` placeholders and weaves the
 * supplied React nodes between the literal parts. Useful when a translation
 * needs to interpolate styled text or interactive elements (e.g. links).
 *
 * Example:
 *   renderWithPlaceholders(t('register.consent.termsLine'), {
 *     terms: <a href="/terms">{t('register.consent.termsLink')}</a>,
 *     privacy: <a href="/privacy">{t('register.consent.privacyLink')}</a>,
 *   });
 */
export function renderWithPlaceholders(
  template: string,
  vars: Record<string, ReactNode>,
): ReactNode[] {
  const parts = template.split(/(\{[a-zA-Z0-9_]+\})/g);
  return parts.map((part, i) => {
    const match = /^\{([a-zA-Z0-9_]+)\}$/.exec(part);
    if (match) {
      const key = match[1];
      const value = vars[key];
      return <span key={i}>{value ?? part}</span>;
    }
    return <span key={i}>{part}</span>;
  });
}
