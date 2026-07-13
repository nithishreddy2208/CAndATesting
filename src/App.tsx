import { HashRouter } from 'react-router-dom';
import { AppRoutes } from './routes/AppRoutes';
import { AuthProvider } from './store/AuthContext';
import { ToastProvider } from './store/ToastContext';
import { LoaderProvider } from './store/LoaderContext';
import { Loader } from './components/Loader';

export default function App() {
  return (
    <LoaderProvider>
      <AuthProvider>
        <ToastProvider>
          <HashRouter>
            <Loader />
            <AppRoutes />
          </HashRouter>
        </ToastProvider>
      </AuthProvider>
    </LoaderProvider>
  );
}
