'use client';

import { useCursor } from '@/lib/useCursor';
import { cn } from '@/lib/utils';

/**
 * Slimer — chaotic, watchful, perpetually drooling.
 * - Follows the cursor with a subtle tilt + parallax (clamped so he never distorts).
 * - Body does a gentle slime wobble.
 * - Drool droplets drip below his mouth on a loop.
 */
export function Slimer({ className }: { className?: string }) {
  const { x, y } = useCursor();

  // Clamp tilts — a few degrees max so he never looks broken.
  const rotate = x * 4;
  const translateX = x * 6;
  const translateY = y * 4;

  return (
    <div
      className={cn('relative select-none pointer-events-none', className)}
      style={{
        transform: `translate(${translateX}px, ${translateY}px) rotate(${rotate}deg)`,
        transition: 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)',
        transformOrigin: '50% 60%',
      }}
    >
      <img
        src="/svg/slimer.svg"
        alt=""
        aria-hidden
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain animate-slime-wobble [will-change:transform]"
      />

      {/* Drool droplets */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[62%] flex justify-center">
        <span
          className="absolute block h-2 w-2 -translate-x-1 rounded-full bg-[#7FE04A] animate-drool"
          style={{
            boxShadow: '0 0 10px #7FE04A, inset -1px -1px 0 rgba(0,0,0,0.15)',
          }}
        />
        <span
          className="absolute left-[52%] block h-1.5 w-1.5 rounded-full bg-[#7FE04A] animate-drool"
          style={{ boxShadow: '0 0 8px #7FE04A', animationDelay: '1.2s' }}
        />
        <span
          className="absolute left-[44%] block h-1.5 w-1.5 rounded-full bg-[#7FE04A] animate-drool"
          style={{ boxShadow: '0 0 8px #7FE04A', animationDelay: '2.4s' }}
        />
      </div>
    </div>
  );
}
