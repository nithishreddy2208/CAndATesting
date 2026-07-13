import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { setLoaderHandlers } from '../services/apiClient';

interface LoaderContextValue {
  isLoading: boolean;
  show: () => void;
  hide: () => void;
}

const LoaderContext = createContext<LoaderContextValue | null>(null);

export function LoaderProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);

  const show = useCallback(() => setCount((n) => n + 1), []);
  const hide = useCallback(() => setCount((n) => Math.max(0, n - 1)), []);

  useEffect(() => {
    setLoaderHandlers(show, hide);
  }, [show, hide]);

  const value = useMemo<LoaderContextValue>(
    () => ({ isLoading: count > 0, show, hide }),
    [count, show, hide]
  );

  return <LoaderContext.Provider value={value}>{children}</LoaderContext.Provider>;
}

export function useLoader(): LoaderContextValue {
  const ctx = useContext(LoaderContext);
  if (!ctx) throw new Error('useLoader must be used inside LoaderProvider');
  return ctx;
}
