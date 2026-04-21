'use client';

import { useCursor } from '@/lib/useCursor';
import { cn } from '@/lib/utils';

/**
 * Library Ghost — watches you. Drifts *toward* the cursor (unlike the others
 * who lean with it), flickers like a bad lightbulb, and casts a soft blue glow.
 */
export function LibraryGhost({ className }: { className?: string }) {
  const { x, y } = useCursor();
  // Drift *toward* cursor — feels like she's turning to see who entered.
  const translateX = x * 8;
  const translateY = y * 5;
  const rotate = -x * 2;

  return (
    <div
      className={cn('relative select-none pointer-events-none animate-flicker', className)}
      style={{
        transform: `translate(${translateX}px, ${translateY}px) rotate(${rotate}deg)`,
        transition: 'transform 800ms cubic-bezier(0.22, 1, 0.36, 1)',
        transformOrigin: '50% 40%',
      }}
    >
      {/* Spectral aura */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-[-10%] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(190,220,255,0.22) 0%, rgba(120,180,255,0.1) 40%, transparent 70%)',
          filter: 'blur(6px)',
        }}
      />
      <img
        src="/svg/library-ghost.svg"
        alt=""
        aria-hidden
        loading="lazy"
        decoding="async"
        className="relative h-full w-full object-contain"
      />
    </div>
  );
}
