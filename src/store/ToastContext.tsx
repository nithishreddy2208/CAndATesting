import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';

type ToastType = 'info' | 'success' | 'error';

interface Toast {
  id: number;
  message: string;
  duration: number;
  type: ToastType;
  actionLabel?: string;
}

export interface ToastOptions {
  duration?: number;
  type?: ToastType;
  actionLabel?: string;
}

interface ToastContextValue {
  show: (message: string, options?: ToastOptions) => void;
  toasts: Toast[];
}

const ToastContext = createContext<ToastContextValue | null>(null);

let nextId = 1;

const DEFAULT_ACTION_LABEL = 'OK';

const SUCCESS_BG = '#198754';

const DEFAULT_DURATION_MS = 3000;
const SUCCESS_DURATION_MS = 1800;

const regionBase: CSSProperties = {
  position: 'fixed',
  zIndex: 10000,
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  pointerEvents: 'none',
};

const topRegionStyle: CSSProperties = {
  ...regionBase,
  top: 16,
  left: 0,
  right: 0,
  alignItems: 'stretch',
  padding: '0 16px',
};

const bottomRegionStyle: CSSProperties = {
  ...regionBase,
  bottom: 24,
  left: '50%',
  transform: 'translateX(-50%)',
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  // Track active dismiss timers per toast id so we can cancel them when the
  // same message is re-triggered (rapid clicks on "copy") and avoid stacking
  // duplicates in the UI.
  const timersRef = useRef<Map<number, number>>(new Map());

  const clearTimer = useCallback((id: number) => {
    const timer = timersRef.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timersRef.current.delete(id);
    }
  }, []);

  const dismiss = useCallback(
    (id: number) => {
      clearTimer(id);
      setToasts((prev) => prev.filter((t) => t.id !== id));
    },
    [clearTimer]
  );

  const scheduleDismiss = useCallback(
    (id: number, duration: number) => {
      clearTimer(id);
      const timer = window.setTimeout(() => dismiss(id), duration);
      timersRef.current.set(id, timer);
    },
    [clearTimer, dismiss]
  );

  const show = useCallback(
    (message: string, options: ToastOptions = {}) => {
      const type: ToastType = options.type ?? 'info';
      const duration =
        options.duration ??
        (type === 'success' ? SUCCESS_DURATION_MS : DEFAULT_DURATION_MS);
      const actionLabel =
        options.actionLabel ?? (type === 'success' ? DEFAULT_ACTION_LABEL : undefined);

      setToasts((prev) => {
        const existing = prev.find((t) => t.message === message && t.type === type);
        if (existing) {
          // Same message is still on screen — just restart its timer so it
          // doesn't disappear mid-read and don't push a second copy.
          scheduleDismiss(existing.id, duration);
          return prev;
        }
        const id = nextId++;
        scheduleDismiss(id, duration);
        return [...prev, { id, message, duration, type, actionLabel }];
      });
    },
    [scheduleDismiss]
  );

  const value = useMemo<ToastContextValue>(() => ({ show, toasts }), [show, toasts]);

  const topToasts = toasts.filter((t) => t.type === 'success');
  const bottomToasts = toasts.filter((t) => t.type !== 'success');

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div style={topRegionStyle} data-testid="toast-region-top">
        {topToasts.map((t) => (
          <div
            key={t.id}
            className="custom-style custom-style--success"
            style={{
              backgroundColor: SUCCESS_BG,
              padding: '12px 16px',
              borderRadius: 4,
              textAlign: 'left',
              pointerEvents: 'auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
              boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
            }}
          >
            <span style={{ color: 'white', fontSize: 16, flex: 1 }}>{t.message}</span>
            {t.actionLabel && (
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'white',
                  fontSize: 16,
                  fontWeight: 700,
                  cursor: 'pointer',
                  textTransform: 'uppercase',
                  padding: 0,
                }}
              >
                {t.actionLabel}
              </button>
            )}
          </div>
        ))}
      </div>
      <div style={bottomRegionStyle} data-testid="toast-region">
        {bottomToasts.map((t) => (
          <div
            key={t.id}
            className="custom-style"
            style={{
              padding: '12px 24px',
              borderRadius: 4,
              minWidth: 280,
              textAlign: 'center',
              pointerEvents: 'auto',
            }}
          >
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
}
