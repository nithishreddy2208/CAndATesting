import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { BeforeLoginLayout } from '../layouts/BeforeLoginLayout';
import { ProtectedRoute } from './ProtectedRoute';
import { RegionProvider } from '../i18n/RegionContext';
import { DEFAULT_REGION_CODE, isRegionCode, type RegionCode } from '../i18n/regions';

/**
 * Reads the market code from the URL path prefix (e.g. /SI/ → "SI").
 * Falls back to DEFAULT_REGION_CODE when the path segment is not a valid market.
 * This is needed because nginx serves the same index.html for all market paths
 * and the HashRouter only sees the hash — the path prefix carries the market intent.
 */
function getRegionFromPathname(): RegionCode {
  const segment = window.location.pathname.split('/')[1]?.toUpperCase();
  return isRegionCode(segment) ? (segment as RegionCode) : DEFAULT_REGION_CODE;
}

const LoginPage = lazy(() => import('../pages/login/LoginPage'));
const ResetPasswordPage = lazy(() => import('../pages/resetpassword/ResetPasswordPage'));
const PasswordUpdatePage = lazy(() => import('../pages/passwordupdate/PasswordUpdatePage'));
const LoginErrorPage = lazy(() => import('../pages/errorpage/LoginErrorPage'));
const RegisterPage = lazy(() => import('../pages/register/RegisterPage'));
const HomePage = lazy(() => import('../pages/home/HomePage'));
const DashboardPage = lazy(() => import('../pages/dashboard/DashboardPage'));
const PointsPage = lazy(() => import('../pages/points/PointsPage'));
const VouchersPage = lazy(() => import('../pages/voucher/VouchersPage'));
const UnsubscribeInfoPage = lazy(
  () => import('../pages/unsubscribeinfopage/UnsubscribeInfoPage')
);
const AfterLoginLayout = lazy(() => import('../layouts/AfterLoginLayout'));

function FullPageFallback() {
  return <div data-testid="route-loading" />;
}

/**
 * Validates the `:region` URL segment. If the region is unknown the user is
 * redirected to the default region while preserving the rest of the path.
 */
function RegionGuard() {
  const { region } = useParams<{ region?: string }>();
  const location = useLocation();

  if (!isRegionCode(region)) {
    const trailing = location.pathname.replace(/^\/[^/]*/, '') || '/home';
    return (
      <Navigate
        to={`/${getRegionFromPathname()}${trailing}${location.search}`}
        replace
      />
    );
  }

  return (
    <RegionProvider>
      <RegionScopedRoutes />
    </RegionProvider>
  );
}

function RegionScopedRoutes() {
  return (
    <Routes>
      <Route element={<BeforeLoginLayout />}>
        <Route index element={<Navigate to="home" replace />} />
        <Route path="home" element={<HomePage />} />
        <Route path="login">
          <Route index element={<LoginPage />} />
          <Route path="resetpassword" element={<ResetPasswordPage />} />
          <Route path="passwordupdate" element={<PasswordUpdatePage />} />
          <Route path="errorpage" element={<LoginErrorPage />} />
        </Route>
        <Route path="register" element={<RegisterPage />} />
      </Route>

      <Route
        path="dashboard"
        element={
          <ProtectedRoute>
            <AfterLoginLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="points" element={<PointsPage />} />
        <Route path="vouchers" element={<VouchersPage />} />
        <Route path="unsubscribepage" element={<UnsubscribeInfoPage />} />
      </Route>

      <Route path="*" element={<Navigate to="home" replace />} />
    </Routes>
  );
}

export function AppRoutes() {
  return (
    <Suspense fallback={<FullPageFallback />}>
      <Routes>
        <Route
          index
          element={<Navigate to={`/${getRegionFromPathname()}/home`} replace />}
        />
        <Route path=":region/*" element={<RegionGuard />} />
        <Route
          path="*"
          element={<Navigate to={`/${getRegionFromPathname()}/home`} replace />}
        />
      </Routes>
    </Suspense>
  );
}
