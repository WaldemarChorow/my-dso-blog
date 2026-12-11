import {useEffect, useState} from 'react';
import clsx from 'clsx';

import styles from './styles.module.css';

const links = [
  {label: 'About me', href: '#about'},
  {label: 'My skills', href: '#skills'},
  {label: 'My projects', href: '#projects'},
  {label: 'Contact', href: '#contact'},
];

export default function Navbar(): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('');

  // Offenes Menü: Escape schließt es, die Seite dahinter scrollt nicht
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setIsOpen(false);
    document.addEventListener('keydown', close);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', close);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <nav className={styles.navbar} aria-label="Main">
      <button
        type="button"
        className={styles.toggle}
        aria-label="Toggle menu"
        aria-expanded={isOpen}
        aria-controls="portfolio-menu"
        onClick={() => setIsOpen(!isOpen)}>
        <span />
        <span />
        <span />
      </button>
      <ul id="portfolio-menu" className={clsx(styles.menu, isOpen && styles.menuOpen)}>
        {links.map(({label, href}) => (
          <li key={href}>
            <a
              href={href}
              aria-current={activeHref === href ? 'location' : undefined}
              onClick={() => {
                setActiveHref(href);
                setIsOpen(false);
              }}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
