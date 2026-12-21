import { useEffect, useRef, useState } from 'react';

function Preview() {
  return (
    <div className="bench" role="img" aria-label="Emon Workbench with a UniPilot application tracker demo, BloodConnect donor search and an ultrasound research illustration">
      <div className="bench-top" />
      <div className="bench-stand" />
      <img className="bench-monitor" src="/workbench/unipilot.svg" alt="" />
      <img className="bench-phone" src="/workbench/bloodconnect.svg" alt="" />
      <img className="bench-paper" src="/workbench/research.svg" alt="" />
      <div className="bench-keys" />
    </div>
  );
}

export default function Workbench() {
  const mount = useRef(null);
  const [mode, setMode] = useState('static');
  const canvas = useRef(null);
  const active = mode === 'loading' || mode === 'ready';

  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    function sync() {
      if (reduced.matches) setMode('static');
      else if (visible && !document.hidden) setMode(mode => mode === 'static' ? 'loading' : mode);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .15;
      sync();
    }, { threshold: .15 });
    observer.observe(mount.current);
    reduced.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    const controller = new AbortController();
    const { signal } = controller;
    const fail = () => {
      if (!signal.aborted) setMode('failed');
    };
    const timeout = window.setTimeout(fail, 15000);
    function ready() {
      clearTimeout(timeout);
      if (!signal.aborted) setMode('ready');
    }
    const element = canvas.current;
    element.addEventListener('webglcontextlost', fail, { signal });
    import('./WorkbenchScene').then(({ mountScene }) => {
      if (!signal.aborted) return mountScene(element, signal, ready);
    }).catch(fail);
    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [active]);

  return (
    <div ref={mount} className="workbench" data-mode={mode}>
      <Preview />
      {active && <canvas ref={canvas} aria-hidden="true" />}
    </div>
  );
}
