import { useEffect, useSyncExternalStore } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';

function SectionNavigation() {
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis) {
      // A fragment can be resolved before React has mounted its destination.
      const restoreNative = () => {
        if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
      };
      const frame = requestAnimationFrame(restoreNative);
      window.addEventListener('hashchange', restoreNative);
      return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener('hashchange', restoreNative);
      };
    }
    function navigate(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest('a[href^="#"]');
      if (!link || link.target === '_blank') return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      // Avoid a simultaneous browser jump and Lenis animation.
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const destination = target.getBoundingClientRect().top + window.scrollY - padding;
      if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
      target.focus({ preventScroll: true });
      lenis.scrollTo(link.hash === '#top' ? 0 : destination);
    }
    let frame;
    function restore() {
      cancelAnimationFrame(frame);
      // History traversal may restore native scrolling before Lenis updates its position.
      frame = requestAnimationFrame(() => {
        const target = document.getElementById(location.hash.slice(1));
        if (!target && location.hash) return;
        const inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        const destination = target ? window.scrollY + target.getBoundingClientRect().top - inset : 0;
        lenis.resize();
        lenis.scrollTo(destination, { immediate: true, force: true });
      });
    }
    if (location.hash) restore();
    window.addEventListener('hashchange', restore);
    document.addEventListener('click', navigate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', restore);
      document.removeEventListener('click', navigate);
    };
  }, [lenis]);
  return null;
}

const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)');
function subscribe(callback) {
  reducedMotion.addEventListener('change', callback);
  return () => reducedMotion.removeEventListener('change', callback);
}

export default function SmoothScroll({ children }) {
  const shouldReduceMotion = useSyncExternalStore(subscribe, () => reducedMotion.matches, () => false);

  if (shouldReduceMotion) return <><SectionNavigation />{children}</>;

  return (
    <ReactLenis root options={{ lerp: 0.1 }}>
      <SectionNavigation />
      {children}
    </ReactLenis>
  );
}
