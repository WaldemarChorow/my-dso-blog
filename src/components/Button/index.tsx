import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';

import styles from './styles.module.css';

type ButtonProps = {
  href: string;
  children: ReactNode;
  /** light: weiß auf Blau, primary: blau gefüllt, outline: nur Rahmen */
  variant?: 'light' | 'primary' | 'outline';
};

export default function Button({href, children, variant = 'light'}: ButtonProps): JSX.Element {
  const className = clsx(styles.button, styles[variant]);

  // Sprungmarken auf derselben Seite brauchen keinen Router-Link
  if (href.startsWith('#')) {
    return <a className={className} href={href}>{children}</a>;
  }
  return <Link className={className} to={href}>{children}</Link>;
}
