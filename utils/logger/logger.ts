type Level = 'debug' | 'info' | 'warn' | 'error';

const LEVEL_ORDER: Record<Level, number> = { debug: 10, info: 20, warn: 30, error: 40 };

function currentThreshold(): number {
  const configured = (process.env.LOG_LEVEL || 'info').toLowerCase() as Level;
  return LEVEL_ORDER[configured] ?? LEVEL_ORDER.info;
}

/**
 * Minimal, dependency-free leveled logger for framework/test diagnostics (fixture lifecycle,
 * mock registration, global setup). This is NOT for asserting on application behavior — use
 * `utils/assertions` for that.
 */
export class Logger {
  constructor(private readonly scope: string = 'framework') {}

  private write(level: Level, message: string, meta?: unknown): void {
    if (LEVEL_ORDER[level] < currentThreshold()) return;
    const line = `[${new Date().toISOString()}] [${level.toUpperCase()}] [${this.scope}] ${message}`;
    const sink = level === 'error' ? console.error : level === 'warn' ? console.warn : console.log;
    if (meta !== undefined) sink(line, meta);
    else sink(line);
  }

  debug(message: string, meta?: unknown): void {
    this.write('debug', message, meta);
  }

  info(message: string, meta?: unknown): void {
    this.write('info', message, meta);
  }

  warn(message: string, meta?: unknown): void {
    this.write('warn', message, meta);
  }

  error(message: string, meta?: unknown): void {
    this.write('error', message, meta);
  }

  /** Returns a new logger scoped as `<this>:<subScope>`, e.g. `logger.child('mockApi')`. */
  child(subScope: string): Logger {
    return new Logger(`${this.scope}:${subScope}`);
  }
}

export const logger = new Logger();
