import {useEffect, useRef, useState} from 'react';

/**
 * Meldet, wann ein Element ins Bild kommt (einmalig).
 * undefined = keine Animation (Handy, ohne JavaScript oder "Bewegung reduzieren"),
 * das Element ist dann ganz normal sichtbar.
 */
export default function useReveal<T extends Element>() {
  const ref = useRef<T>(null);
  const [reveal, setReveal] = useState<'hidden' | 'shown'>();

  useEffect(() => {
    const element = ref.current;
    // keine Einblendung am Handy und bei "Bewegung reduzieren"
    const off = window.matchMedia('(max-width: 996px), (prefers-reduced-motion: reduce)');
    if (!element || off.matches) {
      return undefined;
    }
    setReveal('hidden');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReveal('shown');
          observer.disconnect();
        }
      },
      {rootMargin: '0px 0px -15% 0px'},
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return {ref, reveal};
}
