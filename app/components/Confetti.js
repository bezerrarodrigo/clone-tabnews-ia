'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const ReactConfetti = dynamic(() => import('react-confetti'), { ssr: false });

export function Confetti() {
  const [size, setSize] = useState(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (finished || reducedMotion.matches) return;

    let resizeFrame;
    const update = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      setSize((previous) =>
        previous?.width === width && previous?.height === height
          ? previous
          : { width, height },
      );
    };
    const resize = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(update);
    };
    const start = () => {
      update();
      window.addEventListener('resize', resize);
    };
    const stop = () => {
      if (reducedMotion.matches) setFinished(true);
    };
    const supportsIdleCallback = 'requestIdleCallback' in window;
    const scheduled = supportsIdleCallback
      ? window.requestIdleCallback(start, { timeout: 2000 })
      : window.setTimeout(start, 200);
    reducedMotion.addEventListener('change', stop);

    return () => {
      if (supportsIdleCallback) window.cancelIdleCallback(scheduled);
      else window.clearTimeout(scheduled);
      cancelAnimationFrame(resizeFrame);
      window.removeEventListener('resize', resize);
      reducedMotion.removeEventListener('change', stop);
    };
  }, [finished]);

  if (!size || finished) return null;
  return (
    <ReactConfetti
      width={size.width}
      height={size.height}
      numberOfPieces={300}
      recycle={false}
      onConfettiComplete={() => setFinished(true)}
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none' }}
    />
  );
}
