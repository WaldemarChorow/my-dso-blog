import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import Button from '@site/src/components/Button';
import {tags, type Project} from './projects';

import styles from './card.module.css';

export default function ProjectCard({project, title}: {project: Project; title: string}): JSX.Element {
  const {withBaseUrl} = useBaseUrlUtils();

  return (
    <div className={styles.frame}>
      <article className={styles.card}>
        <h3 className={styles.title}>{title}</h3>
        <ul className={styles.tags}>
          {project.tags.map((tag) => (
            <li key={tag}>
              <img src={withBaseUrl(`/img/projects/skills/${tags[tag].icon}`)} alt={tags[tag].label} />
            </li>
          ))}
        </ul>
        <img
          className={styles.image}
          src={withBaseUrl(`/img/projects/${project.image}`)}
          alt={`Preview of ${project.name}`}
        />
        <div className={styles.content}>
          <p>{project.description}</p>
          <div className={styles.actions}>
            <Button href={project.documentation} variant="primary">
              Documentation
            </Button>
            <Button href={project.github} variant="outline">
              GitHub
            </Button>
          </div>
        </div>
      </article>
    </div>
  );
}
