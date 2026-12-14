import {useRef, useState} from 'react';
import clsx from 'clsx';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';

import styles from './gallery.module.css';

export type Skill = {
  name: string;
  /** kürzerer Name für die schmale Spalte am Handy */
  shortName?: string;
  icon: string;
  items: string[];
};

const SKILLS_PER_SLIDE = 3;

/** Handy-Ansicht: wischbare Karten mit je drei Skills und Punkten darunter */
export default function SkillGallery({skills}: {skills: Skill[]}): JSX.Element {
  const {withBaseUrl} = useBaseUrlUtils();
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const slides: Skill[][] = [];
  for (let i = 0; i < skills.length; i += SKILLS_PER_SLIDE) {
    slides.push(skills.slice(i, i + SKILLS_PER_SLIDE));
  }

  // Abstand von einer Karte zur nächsten
  const step = () => {
    const [first, second] = Array.from(track.current!.children) as HTMLElement[];
    return second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
  };

  return (
    <div className={styles.gallery}>
      <div
        ref={track}
        className={styles.track}
        onScroll={() => setActive(Math.round(track.current!.scrollLeft / step()))}>
        {slides.map((slide) => (
          <ul key={slide[0].name} className={styles.slide}>
            {slide.map((skill) => (
              <li key={skill.name} className={styles.row}>
                <div className={styles.skill}>
                  <img className={styles.icon} src={withBaseUrl(`/img/skills/${skill.icon}`)} alt="" />
                  <span>{skill.shortName ?? skill.name}</span>
                </div>
                <ul className={styles.items}>
                  {skill.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        ))}
      </div>

      <div className={styles.dots}>
        {slides.map((slide, index) => (
          <button
            key={slide[0].name}
            type="button"
            className={clsx(styles.dot, index === active && styles.dotActive)}
            aria-label={`Show skills ${index + 1} of ${slides.length}`}
            aria-current={index === active}
            onClick={() => track.current!.scrollTo({left: index * step(), behavior: 'smooth'})}
          />
        ))}
      </div>
    </div>
  );
}
