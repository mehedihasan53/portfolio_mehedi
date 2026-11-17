import { motion } from 'framer-motion';
import useReveal from '../../hooks/useReveal.js';

export default function Card({
  as = 'div',
  className = '',
  reveal = true,
  children,
  ...props
}) {
  const Element = reveal ? motion[as] : as;
  const revealProps = useReveal();

  return (
    <Element
      className={`card${reveal ? ' rv' : ''}${className ? ` ${className}` : ''}`}
      {...(reveal ? revealProps : {})}
      {...props}
    >
      {children}
    </Element>
  );
}
