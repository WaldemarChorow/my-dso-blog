import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';

import styles from './styles.module.css';

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: 'light' | 'primary' | 'outline';
};

export default function Button({href, children, variant = 'light'}: ButtonProps): JSX.Element {
  const className = clsx(styles.button, styles[variant]);

  if (href.startsWith('#')) {
    return (
      <a className={className} href={href}>
        {children}
      </a>
    );
  }
  return (
    <Link className={className} to={href}>
      {children}
    </Link>
  );
}
