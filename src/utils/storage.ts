export const storage = {
  get<T = string>(key: string): T | null {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return null;
      try {
        return JSON.parse(raw) as T;
      } catch {
        return raw as unknown as T;
      }
    } catch {
      return null;
    }
  },

  set(key: string, value: unknown): void {
    try {
      const v = typeof value === 'string' ? value : JSON.stringify(value);
      window.localStorage.setItem(key, v);
    } catch {
      // intentionally swallow quota / privacy-mode errors
    }
  },

  remove(key: string): void {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // ignore
    }
  },

  clear(): void {
    try {
      window.localStorage.clear();
    } catch {
      // ignore
    }
  },
};

export const STORAGE_KEYS = {
  ROtoken: 'ROtoken',
  ROemail: 'ROemail',
  alphnumb: 'alphnumb',
  nodeviceid: 'nodeviceid',
  notregerror: 'notregerror',
  errormismatch: 'errormismatch',
  psederror: 'psederror',
  deleterror: 'deleterror',
  loggedIn: 'loggedIn',
  pathname: 'pathname',
} as const;
