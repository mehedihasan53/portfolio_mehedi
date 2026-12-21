import { useEffect, useRef } from 'react';

export default function ScrollProgress() {
  const progressRef = useRef(null);

  useEffect(() => {
    function updateProgress() {
      if (updateProgress.frame) return;

      updateProgress.frame = window.requestAnimationFrame(() => {
        updateProgress.frame = 0;
        const page = document.documentElement;
        const scrollableHeight = page.scrollHeight - page.clientHeight;
        const progress = scrollableHeight > 0
          ? Math.min(1, Math.max(0, page.scrollTop / scrollableHeight))
          : 0;
        const bar = progressRef.current;

        if (bar) {
          bar.style.transform = `scaleX(${progress})`;
        }
      });
    }

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      if (updateProgress.frame) window.cancelAnimationFrame(updateProgress.frame);
    };
  }, []);

  return (
    <div
      ref={progressRef}
      id="bar"
      aria-hidden="true"
    />
  );
}
