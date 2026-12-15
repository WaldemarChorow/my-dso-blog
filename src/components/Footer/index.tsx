import Link from '@docusaurus/Link';
import motion from '@site/src/css/motion.module.css';
import {profile} from '@site/src/data/profile';
import useReveal from '@site/src/hooks/useReveal';

import styles from './styles.module.css';

export default function Footer(): JSX.Element {
  const up = useReveal<HTMLDivElement>();

  return (
    <footer className={styles.footer}>
      <div ref={up.ref} data-reveal={up.reveal} className={motion.riseOnReveal}>
        <div className={motion.nudge}>
          <a className={styles.up} href="#about" aria-label="Back to top">
            <svg width="10" height="48" viewBox="0 0 10 48" fill="none" aria-hidden="true">
              <path d="M5 47V2M1 7l4-5 4 5" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </a>
        </div>
      </div>
      <div className={styles.legal}>
        <span>
          © {profile.name} {new Date().getFullYear()}
        </span>
        <Link to="/legal-notice">Legal notice</Link>
      </div>
    </footer>
  );
}
