import { useNavigate } from 'react-router-dom';

const ListItems = () => {
  const navigate = useNavigate();

  const handleClick = (path: string) => navigate(path);

  return (
    <>Temp Fix</>
    // <>
    //   <ListSubheader component="div" inset>
    //     <ListItemText primary="Plants" />
    //   </ListSubheader>
    //   <ListItemButton onClick={() => handleClick('/plants-dashboard')}>
    //     <ListItemIcon>
    //       <GrassIcon />
    //       <DashboardIcon />
    //     </ListItemIcon>
    //     <ListItemText primary="Dashboard" />
    //   </ListItemButton>
    //   <ListItemButton onClick={() => handleClick('/plants-reviews')}>
    //     <ListItemIcon>
    //       <GrassIcon />
    //       <GradingIcon />
    //     </ListItemIcon>
    //     <ListItemText primary="Reviews" />
    //   </ListItemButton>
    //   <Divider sx={{ my: 1 }} />
    //   <ListSubheader component="div" inset>
    //     Additives
    //   </ListSubheader>
    //   <ListItemButton onClick={() => handleClick('/additives-dashboard')}>
    //     <ListItemIcon>
    //       <FastfoodIcon />
    //       <DashboardIcon />
    //     </ListItemIcon>
    //     <ListItemText primary="Dashboard" />
    //   </ListItemButton>
    //   <ListItemButton onClick={() => handleClick('/additives-reviews')}>
    //     <ListItemIcon>
    //       <FastfoodIcon />
    //       <GradingIcon />
    //     </ListItemIcon>
    //     <ListItemText primary="Reviews" />
    //   </ListItemButton>
    // </>
  );
};

export default ListItems;
