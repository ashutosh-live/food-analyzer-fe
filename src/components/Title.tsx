import type { ReactNode } from 'react';
import Typography from '@mui/material/Typography';

interface TitleProps {
  children?: ReactNode;
}

const Title = (props: TitleProps) => (
  <Typography component="h2" variant="h6" color="primary" gutterBottom>
    {props.children}
  </Typography>
);

export default Title;
