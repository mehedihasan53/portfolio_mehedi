import { motion } from 'framer-motion';
import useReveal from '../../hooks/useReveal.js';

export default function Reveal({ as = 'div', className = '', children, ...props }) {
  const Element = motion[as];
  const revealProps = useReveal();

  return (
    <Element
      className={`rv ${className}`.trim()}
      {...revealProps}
      {...props}
    >
      {children}
    </Element>
  );
}
