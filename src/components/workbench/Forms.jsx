import { useEffect, useRef, useState } from 'react';

export default function Forms({ index }) {
  const canvas = useRef(null);
  const scene = useRef(null);
  const [ready, setReady] = useState(false);
  const cover = index === undefined;
  useEffect(() => {
    const element = canvas.current;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const section = element.closest('section');
    let visible = false;
    let loading = false;
    let cancelled = false;
    function fallback() {
      scene.current?.dispose();
      scene.current = null;
      setReady(false);
    }
    async function sync() {
      const play = visible && !document.hidden && !media.matches;
      scene.current?.visible(play);
      if (media.matches) setReady(false);
      if (!play || loading || cancelled) return;
      if (scene.current) return setReady(true);
      loading = true;
      try {
        const { mount } = await import('./KineticForms');
        if (cancelled || media.matches || !visible) return;
        scene.current = mount(element, section, cover);
        setReady(true);
      } catch {
        fallback();
      } finally {
        loading = false;
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    media.addEventListener('change', sync);
    element.addEventListener('webglcontextlost', fallback);
    document.addEventListener('visibilitychange', sync);
    return () => {
      cancelled = true;
      observer.disconnect();
      media.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      element.removeEventListener('webglcontextlost', fallback);
      scene.current?.dispose();
      scene.current = null;
    };
  }, [cover]);

  return (
    <div className="forms" aria-hidden="true" data-ready={ready}>
      <div className="form-fallback">
        {Array.from({length: 24}, (_, i) => <i key={i} style={{transform: 'rotate(' + (i * 7.5 + (index ?? 0) * 15) + 'deg)'}} />)}
      </div>
      <canvas ref={canvas} data-index={index ?? 0} />
    </div>
  );
}
