import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {PageMetadata} from '@docusaurus/theme-common';
import Navbar from '@site/src/components/Navbar';
import Hero from '@site/src/components/Hero';
import Skills from '@site/src/components/Skills';
import Projects from '@site/src/components/Projects';

import styles from './index.module.css';

// Bewusst ohne <Layout>: die Portfolio-Seite hat eine eigene Navbar.
export default function Home(): JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  return (
    <>
      <PageMetadata
        title={`Waldemar Chorow | ${siteConfig.title}`}
        description="Portfolio of Waldemar Chorow, DevSecOps Engineer"
      />
      <div className={styles.page}>
        <header id="about" className={styles.header}>
          <Navbar />
          <Hero />
        </header>
        <main>
          <Skills />
          <Projects />
        </main>
      </div>
    </>
  );
}
