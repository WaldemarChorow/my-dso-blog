import Link from '@docusaurus/Link';
import {PageMetadata} from '@docusaurus/theme-common';
import clsx from 'clsx';
import {profile} from '@site/src/data/profile';

import styles from './legal-notice.module.css';

const street = 'Schulbrink 18';
const city = '31675 Bückeburg-Cammer, Niedersachsen';

export default function LegalNotice(): JSX.Element {
  return (
    <>
      <PageMetadata title="Legal notice" description="Legal notice and privacy information" />
      <main className={clsx('portfolio', styles.page)}>
        <article className={styles.content}>
          <Link className={styles.back} to="/">
            ← Back to portfolio
          </Link>
          <h1>Legal notice</h1>

          <h2>Information according to § 5 DDG</h2>
          <p>
            {profile.name}
            <br />
            {street}
            <br />
            {city}
            <br />
            Germany
          </p>
          <p>
            Email: <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
          <p>Responsible for the content according to § 18 (2) MStV: {profile.name}, address as above.</p>

          <h2>About this project</h2>
          <p>
            This website is a private, non-commercial portfolio. It was created in cooperation with the{' '}
            <a href="https://developerakademie.com/" target="_blank" rel="noopener noreferrer">
              Developer Akademie
            </a>{' '}
            as part of my DevSecOps training. The design follows the specifications of the Developer Akademie.
            I am responsible for the content.
          </p>

          <h2>Security content</h2>
          <p>
            Write-ups about security challenges are for educational purposes only. The techniques described
            may only be used on your own systems or on systems you are explicitly authorised to test.
          </p>

          <h2>Liability for content and links</h2>
          <p>
            The content is prepared with care, but I cannot guarantee that it is correct, complete or up to
            date. This website links to external sites whose content I cannot control. Their operators are
            responsible for them. If I learn of an infringement, I will remove the content or link.
          </p>

          <h2>Copyright and trademarks</h2>
          <p>
            The content of this website is subject to German copyright law. Names and logos of third parties
            belong to their respective owners and are used only to describe skills and projects. This website
            is not affiliated with or endorsed by these owners.
          </p>

          <h2>Privacy</h2>
          <p>
            I use no analytics, advertising or tracking cookies, and fonts are served from this website. Your
            browser may store your display settings locally.
          </p>
          <p>
            The website is hosted on GitHub Pages (GitHub, Inc., USA). When you visit it, GitHub processes
            technical data such as your IP address to deliver and protect the site. Some documentation pages
            also load images directly from GitHub. The legal basis is Art. 6 (1) (f) GDPR. Details are in the{' '}
            <a
              href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
              target="_blank"
              rel="noopener noreferrer">
              GitHub Privacy Statement
            </a>
            .
          </p>
          <p>
            If you email me, I use your data only to answer you. You have the right to access, correct and
            delete your data, to restrict or object to its processing, and to complain to a data protection
            supervisory authority.
          </p>
        </article>
      </main>
    </>
  );
}
