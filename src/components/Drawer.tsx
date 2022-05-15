import ListItems from './ListItems';

// import { DRAWER_WIDTH } from '../utils/constants';

// const StyledMuiDrawer = styled(MuiDrawer, {
//   shouldForwardProp: (prop) => prop !== 'open',
// })(({ theme, open }) => ({
//   '& .MuiDrawer-paper': {
//     position: 'relative',
//     whiteSpace: 'nowrap',
//     width: DRAWER_WIDTH,
//     transition: theme.transitions.create('width', {
//       easing: theme.transitions.easing.sharp,
//       duration: theme.transitions.duration.enteringScreen,
//     }),
//     boxSizing: 'border-box',
//     ...(!open && {
//       overflowX: 'hidden',
//       transition: theme.transitions.create('width', {
//         easing: theme.transitions.easing.sharp,
//         duration: theme.transitions.duration.leavingScreen,
//       }),
//       width: theme.spacing(7),
//       [theme.breakpoints.up('sm')]: {
//         width: theme.spacing(9),
//       },
//     }),
//   },
// }));

interface DrawerProps {
  open?: boolean;
  toggleDrawer: VoidFunction;
}

const Drawer = ({ open, toggleDrawer }: DrawerProps) => (
  <ListItems />
  // <StyledMuiDrawer variant="permanent" open={open}>
  //   <Toolbar
  //     sx={{
  //       display: 'flex',
  //       alignItems: 'center',
  //       justifyContent: 'flex-end',
  //       px: [1],
  //     }}
  //   >
  //     <IconButton onClick={toggleDrawer}>
  //       <ChevronLeftIcon />
  //     </IconButton>
  //   </Toolbar>
  //   <Divider />
  //   <List component="nav">
  //     <ListItems />
  //   </List>
  // </StyledMuiDrawer>
);

export default Drawer;
