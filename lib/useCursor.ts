'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Normalized cursor position relative to viewport center.
 * x: -1 (left edge) → 1 (right edge)
 * y: -1 (top)       → 1 (bottom)
 *
 * RAF-throttled and only subscribes on pointer-capable devices.
 * Falls back to {0,0} during SSR.
 */
export function useCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const latest = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Respect reduced-motion preference and skip on touch-only devices.
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const hasPointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    if (prefersReduced || !hasPointer) return;

    function onMove(e: MouseEvent) {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      latest.current.x = Math.max(-1, Math.min(1, (e.clientX - cx) / cx));
      latest.current.y = Math.max(-1, Math.min(1, (e.clientY - cy) / cy));
      if (raf.current === null) {
        raf.current = window.requestAnimationFrame(() => {
          setPos({ ...latest.current });
          raf.current = null;
        });
      }
    }

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (raf.current !== null) window.cancelAnimationFrame(raf.current);
    };
  }, []);

  return pos;
}
