import useBaseUrl from '@docusaurus/useBaseUrl';
import Footer from '@site/src/components/Footer';
import SectionTitle from '@site/src/components/SectionTitle';
import {profile} from '@site/src/data/profile';

import styles from './styles.module.css';

function Icon({name}: {name: 'mail' | 'linkedin'}) {
  return (
    <span className={styles.icon} aria-hidden="true">
      <img src={useBaseUrl(`/img/${name}-icon-default.svg`)} alt="" />
      <img src={useBaseUrl(`/img/${name}-icon-hover.svg`)} alt="" />
    </span>
  );
}

export default function Contact(): JSX.Element {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.contact}>
        <div>
          <SectionTitle>Contact me</SectionTitle>
          <p>Feel free to reach out with job offers or opportunities.</p>
          <ul className={styles.points}>
            <li>I am looking for a role as a DevSecOps Engineer.</li>
            <li>I contribute with automation, containers and a security-first mindset.</li>
            <li>I enjoy learning and working together in a team.</li>
          </ul>
        </div>
        <div className={styles.details}>
          <p className={styles.lead}>Looking forward to hearing from you!</p>
          <a className={styles.link} href={`mailto:${profile.email}`}>
            <Icon name="mail" />
            {profile.email}
          </a>
          <a className={styles.link} href={profile.linkedIn} target="_blank" rel="noopener noreferrer">
            <Icon name="linkedin" />
            <span className={styles.underline}>Profile Page</span>
          </a>
        </div>
      </div>

      <Footer />
    </section>
  );
}
