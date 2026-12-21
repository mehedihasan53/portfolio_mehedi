import { useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

export default function Reveal({ as: Element = 'div', className = '', children, ...props }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const visible = useInView(ref, { once: true, amount: 0.1 });
  return (
    <Element ref={ref} className={`rv ${className}`.trim()} data-revealed={visible || reduced} {...props}>
      {children}
    </Element>
  );
}
