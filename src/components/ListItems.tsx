import { useNavigate } from 'react-router-dom';

import Divider from '@mui/material/Divider';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ListSubheader from '@mui/material/ListSubheader';
import GrassIcon from '@mui/icons-material/Grass';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import DashboardIcon from '@mui/icons-material/Dashboard';
import GradingIcon from '@mui/icons-material/Grading';

const ListItems = () => {
  const navigate = useNavigate();

  const handleClick = (path: string) => navigate(path);

  return (
    <>
      <ListSubheader component="div" inset>
        <ListItemText primary="Plants" />
      </ListSubheader>
      <ListItemButton onClick={() => handleClick('/plants-dashboard')}>
        <ListItemIcon>
          <GrassIcon />
          <DashboardIcon />
        </ListItemIcon>
        <ListItemText primary="Dashboard" />
      </ListItemButton>
      <ListItemButton onClick={() => handleClick('/plants-reviews')}>
        <ListItemIcon>
          <GrassIcon />
          <GradingIcon />
        </ListItemIcon>
        <ListItemText primary="Reviews" />
      </ListItemButton>
      <Divider sx={{ my: 1 }} />
      <ListSubheader component="div" inset>
        Additives
      </ListSubheader>
      <ListItemButton onClick={() => handleClick('/additives-dashboard')}>
        <ListItemIcon>
          <FastfoodIcon />
          <DashboardIcon />
        </ListItemIcon>
        <ListItemText primary="Dashboard" />
      </ListItemButton>
      <ListItemButton onClick={() => handleClick('/additives-reviews')}>
        <ListItemIcon>
          <FastfoodIcon />
          <GradingIcon />
        </ListItemIcon>
        <ListItemText primary="Reviews" />
      </ListItemButton>
    </>
  );
};

export default ListItems;
