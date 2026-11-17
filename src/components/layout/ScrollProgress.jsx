import { useEffect, useState } from 'react';
import { labels } from '../../data/siteContent.js';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function updateProgress() {
      const page = document.documentElement;
      const denominator = page.scrollHeight - page.clientHeight || 1;
      setProgress((page.scrollTop / denominator) * 100);
    }

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <div
      id="bar"
      role="progressbar"
      aria-label={labels.scrollProgress}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
      style={{ width: `${progress}%` }}
    />
  );
}
