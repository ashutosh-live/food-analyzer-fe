import type { ReactNode } from 'react';

interface TitleProps {
  children?: ReactNode;
}

const Title = (props: TitleProps) => <>{props.children}</>;

export default Title;
