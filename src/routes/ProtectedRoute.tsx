import { Navigate, useLocation } from 'react-router-dom';
import { type ReactNode } from 'react';
import { useAuth } from '../store/AuthContext';
import { useRegion } from '../i18n/RegionContext';

interface Props {
  children: ReactNode;
}

export function ProtectedRoute({ children }: Props) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const { region } = useRegion();

  if (!isAuthenticated) {
    return (
      <Navigate to={`/${region.code}/login`} replace state={{ from: location }} />
    );
  }
  return <>{children}</>;
}
