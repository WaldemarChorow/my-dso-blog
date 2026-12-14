import {useState, type CSSProperties} from 'react';
import Link from '@docusaurus/Link';
import SectionTitle from '@site/src/components/SectionTitle';
import useReveal from '@site/src/hooks/useReveal';
import ProjectCard from './ProjectCard';
import {desktopProjects, mobileProjects} from './projects';

import styles from './styles.module.css';

export default function Projects(): JSX.Element {
  const steps = useReveal<HTMLOListElement>();
  const card = useReveal<HTMLDivElement>();
  const [active, setActive] = useState(0);
  const project = desktopProjects[active];

  const moreLink = (
    <Link className={styles.more} to="/docs/projects/overview">
      <span aria-hidden="true">↳</span> <span>see more projects</span>
    </Link>
  );

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.inner}>
        <SectionTitle>My project highlights</SectionTitle>

        <div className={styles.desktop}>
          <div>
            <ol ref={steps.ref} className={styles.list} data-reveal={steps.reveal}>
              {desktopProjects.map(({name}, index) => (
                <li key={name} style={{'--delay': `${index * 220}ms`} as CSSProperties}>
                  <button type="button" aria-current={index === active} onClick={() => setActive(index)}>
                    {name}
                  </button>
                </li>
              ))}
            </ol>
            {moreLink}
          </div>
          <div ref={card.ref} className={styles.uncover} data-reveal={card.reveal} aria-live="polite">
            <ProjectCard project={project} title={`Project ${project.name}`} />
          </div>
        </div>

        <div className={styles.mobile}>
          {mobileProjects.map((item, index) => (
            <ProjectCard key={item.name} project={item} title={`${index + 1}. ${item.name}`} />
          ))}
          <p>Curious about my other work? You will find more projects in my documentation.</p>
          {moreLink}
        </div>
      </div>
    </section>
  );
}
