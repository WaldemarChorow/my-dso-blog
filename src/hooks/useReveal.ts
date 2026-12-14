import {useEffect, useRef, useState} from 'react';

export default function useReveal<T extends Element>() {
  const ref = useRef<T>(null);
  const [reveal, setReveal] = useState<'hidden' | 'shown'>();

  useEffect(() => {
    const element = ref.current;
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
