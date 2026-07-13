import { Outlet } from 'react-router-dom';
import { HeaderBl } from '../components/HeaderBl';

export function BeforeLoginLayout() {
  return (
    <>
      <HeaderBl />
      <Outlet />
    </>
  );
}
