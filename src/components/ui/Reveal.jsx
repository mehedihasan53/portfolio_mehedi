import { useEffect, useRef } from 'react';

let observer;

export default function Reveal({ as: Element = 'div', className = '', children, ...props }) {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    observer ??= new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.dataset.revealed = 'true';
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1 });
    observer.observe(element);
    return () => observer.unobserve(element);
  }, []);
  return (
    <Element ref={ref} className={`rv ${className}`.trim()} {...props}>
      {children}
    </Element>
  );
}
