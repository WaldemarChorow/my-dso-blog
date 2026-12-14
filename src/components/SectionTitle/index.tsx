import type {ReactNode} from 'react';
import useReveal from '@site/src/hooks/useReveal';

import styles from './styles.module.css';

export default function SectionTitle({children}: {children: ReactNode}): JSX.Element {
  const {ref, reveal} = useReveal<HTMLHeadingElement>();

  return (
    <h2 ref={ref} className={styles.title} data-reveal={reveal}>
      {children}
    </h2>
  );
}
