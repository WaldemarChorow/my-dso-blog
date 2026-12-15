import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {PageMetadata} from '@docusaurus/theme-common';
import clsx from 'clsx';
import Navbar from '@site/src/components/Navbar';
import Hero from '@site/src/components/Hero';
import Skills from '@site/src/components/Skills';
import Projects from '@site/src/components/Projects';
import Contact from '@site/src/components/Contact';

import styles from './index.module.css';

export default function Home(): JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  return (
    <>
      <PageMetadata
        title={`Waldemar Chorow | ${siteConfig.title}`}
        description="Portfolio of Waldemar Chorow, DevSecOps Engineer"
      />
      <div className={clsx('portfolio', styles.page)}>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <header id="about" className={styles.header}>
          <Navbar />
          <Hero />
        </header>
        <main>
          <Skills />
          <Projects />
          <Contact />
        </main>
      </div>
    </>
  );
}
