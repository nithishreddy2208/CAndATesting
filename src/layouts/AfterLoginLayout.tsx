import { Outlet } from 'react-router-dom';
import { Header } from '../components/Header';

export default function AfterLoginLayout() {
  return (
    <div className="app-page">
      <Header />
      <Outlet />
    </div>
  );
}
