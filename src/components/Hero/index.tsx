import useBaseUrl from '@docusaurus/useBaseUrl';
import Button from '@site/src/components/Button';
import motion from '@site/src/css/motion.module.css';

import styles from './styles.module.css';

export default function Hero(): JSX.Element {
  const photo = useBaseUrl('/img/waldemar-chorow-cv-photo.jpg');

  return (
    <section id="content" className={styles.hero} tabIndex={-1}>
      <div className={styles.intro}>
        <p className={styles.greeting}>
          Hey there. <span aria-hidden="true">👋</span> I am
        </p>
        <h1 className={styles.name}>Waldemar Chorow</h1>
        <p className={styles.role}>DevSecOps Engineer</p>
      </div>

      <img className={styles.photo} src={photo} alt="Portrait of Waldemar Chorow" />

      <div className={styles.about}>
        <p className={styles.text}>
          I am passionate about building secure and automated systems. Right now I am deepening my skills in
          containers, CI/CD and IT security, for example by solving OWASP Juice Shop challenges. I am always
          learning and enjoy turning new knowledge into working projects.
        </p>
        <div className={motion.riseOnLoad}>
          <div className={motion.nudge}>
            <Button href="#contact">Contact me</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
