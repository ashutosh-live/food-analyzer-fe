import { useState } from 'react';
import { useLocation, Navigate, Outlet } from 'react-router-dom';

import Box from '@mui/material/Box';

import Copyright from './Copyright';
import HeaderBar from './HeaderBar';
import Drawer from './Drawer';
import { useAppSelector } from '../hooks';
import { AUTH_STATUS } from '../slices/auth';

export const BaseLayout = () => (
  <>
    <Outlet />
    <Copyright />
  </>
);

export const PrivateLayout = () => {
  const authStatus = useAppSelector((state) => state.auth.status);
  const location = useLocation();

  const [open, setOpen] = useState(true);

  const toggleDrawer = () => {
    setOpen(!open);
  };

  if (authStatus === AUTH_STATUS.FAILED) {
    // Redirect them to the /login page, but save the current location they were
    // trying to go to when they were redirected. This allows us to send them
    // along to that page after they login, which is a nicer user experience
    // than dropping them off on the home page.
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return (
    <Box sx={{ display: 'flex' }}>
      <HeaderBar open={open} toggleDrawer={toggleDrawer} />
      <Drawer open={open} toggleDrawer={toggleDrawer} />
      <Outlet />
    </Box>
  );
};
