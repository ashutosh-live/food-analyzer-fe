import { useLocation, Navigate, Outlet } from 'react-router-dom';

import HeaderBar from './HeaderBar';
import { useAppSelector } from '../hooks';
import { SERVICE_STATUS } from '../utils/types';
import { ADMIN_ROUTE_PERMISSION } from '../utils/constants';
import { checkPermission } from '../utils/common';

export const BaseLayout = () => (
  <div className="mainBg-Section">
    <Outlet />
  </div>
);

export const PrivateLayout = () => {
  const authStatus = useAppSelector((state) => state.auth.status);
  const location = useLocation();

  if (authStatus === SERVICE_STATUS.FAILED) {
    // Redirect them to the /login page, but save the current location they were
    // trying to go to when they were redirected. This allows us to send them
    // along to that page after they login, which is a nicer user experience
    // than dropping them off on the home page.
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return (
    <>
      <HeaderBar />
      <Outlet />
    </>
  );
};
export const AdminLayout = () => {
  //const authStatus = useAppSelector((state) => state.auth.status);
  const authRoles = useAppSelector((state) => state.auth.authRoles);
  const location = useLocation();
  if (!checkPermission(ADMIN_ROUTE_PERMISSION, authRoles)) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return (
    <>
      <HeaderBar />
      <Outlet />
    </>
  );
};
