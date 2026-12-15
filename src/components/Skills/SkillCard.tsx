import type {CSSProperties} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useReveal from '@site/src/hooks/useReveal';

import styles from './styles.module.css';

type SkillCardProps = {
  name: string;
  icon: string;
  items: string[];
  index: number;
};

export default function SkillCard({name, icon, items, index}: SkillCardProps): JSX.Element {
  const {ref, reveal} = useReveal<HTMLLIElement>();
  const iconUrl = useBaseUrl(`/img/skills/${icon}`);

  return (
    <li
      ref={ref}
      className={styles.card}
      data-reveal={reveal}
      style={{'--delay': `${300 + index * 120}ms`} as CSSProperties}
      tabIndex={0}>
      <div className={styles.front}>
        <img className={styles.icon} src={iconUrl} alt="" />
        <span className={styles.label}>{name}</span>
      </div>
      <div className={styles.back}>
        <h3 className={styles.cardTitle}>How I used this skill</h3>
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}
