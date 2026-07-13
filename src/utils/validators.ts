import type { Validate } from 'react-hook-form';

const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;

const NAME_PATTERN = /^[A-Za-zÀ-ž\s'-]+$/;

export const required =
  (msg = 'Required'): Validate<unknown, unknown> =>
  (v) =>
    (typeof v === 'string' ? v.trim().length > 0 : v != null) || msg;

export const emailFormat =
  (msg = 'Invalid e-mail address'): Validate<unknown, unknown> =>
  (v) =>
    typeof v !== 'string' || v.length === 0 || EMAIL_PATTERN.test(v) || msg;

export const minLengthValidator =
  (n: number, msg?: string): Validate<unknown, unknown> =>
  (v) =>
    typeof v !== 'string' ||
    v.length === 0 ||
    v.length >= n ||
    (msg ?? `Minimum ${n} characters required`);

/**
 * Messages used by the locale-aware validator factories below. Pass the
 * translator output from the call site so the messages live alongside the
 * rest of the locale tree, not buried in a utility file.
 */
export interface PasswordStrengthMessages {
  needsUpper: string;
  needsLower: string;
  needsNumber: string;
  noSpace: string;
}

export interface NameValidatorMessages {
  invalid: string;
  noSpecialChars: string;
}

/**
 * Factory: given locale strings, returns a `react-hook-form` validator that
 * checks password complexity and emits the appropriate localized message.
 */
export const passwordStrengthValidator =
  (msgs: PasswordStrengthMessages): Validate<unknown, unknown> =>
  (v) => {
    if (typeof v !== 'string' || v.length === 0) return true;
    if (!/[A-Z]/.test(v)) return msgs.needsUpper;
    if (!/[a-z]/.test(v)) return msgs.needsLower;
    if (!/[0-9]/.test(v)) return msgs.needsNumber;
    if (/\s/.test(v)) return msgs.noSpace;
    return true;
  };

/** Factory variant of the name validator. Same pattern as `passwordStrengthValidator`. */
export const nameValidatorFactory =
  (msgs: NameValidatorMessages): Validate<unknown, unknown> =>
  (v) => {
    if (typeof v !== 'string' || v.length === 0) return true;
    if (!/[A-Za-z\s-]/.test(v)) return msgs.invalid;
    if (/[0-9]/.test(v)) return msgs.invalid;
    if (/[!@#$%^&*()_+=[\]{};':"\\|,.<>/?]/.test(v)) return msgs.noSpecialChars;
    return true;
  };

/**
 * Group-level "confirm matches password" validator builder.
 * Use with `validate` on the confirm field, passing form.getValues().
 */
export function confirmedMatch(
  passwordRef: () => string | undefined,
  msg: string
): Validate<unknown, unknown> {
  return (v) =>
    typeof v !== 'string' || v.length === 0 || v === passwordRef() || msg;
}

export const patterns = { EMAIL: EMAIL_PATTERN, NAME: NAME_PATTERN };
