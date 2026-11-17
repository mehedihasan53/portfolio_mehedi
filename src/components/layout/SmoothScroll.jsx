import { useReducedMotion } from 'framer-motion';
import { ReactLenis } from 'lenis/react';

export default function SmoothScroll({ children }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) return children;

  return (
    <ReactLenis root options={{ anchors: true, lerp: 0.1 }}>
      {children}
    </ReactLenis>
  );
}
