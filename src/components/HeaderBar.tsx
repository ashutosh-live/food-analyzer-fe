import { useState, useEffect, MouseEvent } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Badge from '@mui/material/Badge';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsIcon from '@mui/icons-material/Notifications';
import MuiAppBar, { AppBarProps as MuiAppBarProps } from '@mui/material/AppBar';
import Tooltip from '@mui/material/Tooltip';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Avatar from '@mui/material/Avatar';

import { DRAWER_WIDTH, PATH_TITLE_MAP } from '../utils/constants';
import { useAppSelector, useAppDispatch } from '../hooks';
import { logout, AUTH_STATUS } from '../slices/auth';

interface AppBarProps extends MuiAppBarProps {
  open?: boolean;
}

const StyledMuiAppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})<AppBarProps>(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: DRAWER_WIDTH,
    width: `calc(100% - ${DRAWER_WIDTH}px)`,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

interface HeaderBarProps {
  open?: boolean;
  toggleDrawer: VoidFunction;
}

const HeaderBar = ({ open, toggleDrawer }: HeaderBarProps) => {
  const location = useLocation();
  const [title, setTitle] = useState<string>('');

  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);
  const authStatus = useAppSelector((state) => state.auth.status);
  const userDetails = useAppSelector((state) => state.auth.userDetails);

  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  useEffect(() => {
    setTitle(PATH_TITLE_MAP[location.pathname] || 'Page not found :(');
  }, [location]);

  const settings = [
    {
      label: 'Profile',
      handleClick: () => {
        console.log('Profile Clicked');
      },
    },
    {
      label: 'Account',
      handleClick: () => {
        console.log('Account Clicked');
      },
    },
    {
      label: 'Dashboard',
      handleClick: () => {
        console.log('Dashboard Clicked');
      },
    },
    {
      label: 'Logout',
      handleClick: () => {
        dispatch(logout());
        navigate('/');
      },
    },
  ];

  const handleOpenUserMenu = (event: MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  if (authStatus !== AUTH_STATUS.SUCCESS || !userDetails) {
    return <p />;
  }

  return (
    <StyledMuiAppBar position="absolute" open={open}>
      <Toolbar
        sx={{
          pr: '24px', // keep right padding when drawer closed
        }}
      >
        <IconButton
          edge="start"
          color="inherit"
          aria-label="open drawer"
          onClick={toggleDrawer}
          sx={{
            marginRight: '36px',
            ...(open && { display: 'none' }),
          }}
        >
          <MenuIcon />
        </IconButton>
        <Typography
          component="h1"
          variant="h6"
          color="inherit"
          noWrap
          sx={{ flexGrow: 1 }}
        >
          {title}
        </Typography>
        <IconButton
          color="inherit"
          sx={{
            marginRight: '10px',
          }}
        >
          <Badge badgeContent={4} color="secondary">
            <NotificationsIcon />
          </Badge>
        </IconButton>
        <Box>
          <Tooltip title="Open settings">
            <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
              <Avatar
                alt={userDetails?.name}
                src="/static/images/avatar/2.jpg"
              />
            </IconButton>
          </Tooltip>
          <Menu
            sx={{ mt: '45px' }}
            id="menu-appbar"
            anchorEl={anchorElUser}
            anchorOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            keepMounted
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            open={Boolean(anchorElUser)}
            onClose={handleCloseUserMenu}
          >
            {settings.map((setting) => (
              <MenuItem key={setting.label} onClick={setting.handleClick}>
                <Typography textAlign="center">{setting.label}</Typography>
              </MenuItem>
            ))}
          </Menu>
        </Box>
      </Toolbar>
    </StyledMuiAppBar>
  );
};

export default HeaderBar;
