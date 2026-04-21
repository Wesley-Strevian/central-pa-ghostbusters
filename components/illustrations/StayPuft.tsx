'use client';

import { useCursor } from '@/lib/useCursor';
import { cn } from '@/lib/utils';

/**
 * Stay-Puft — giant, slow, friendly, blinks occasionally.
 * - Sways with the cursor (heavy inertia — he's enormous).
 * - Tiny eye-blink overlay fires every few seconds.
 */
export function StayPuft({ className }: { className?: string }) {
  const { x } = useCursor();
  // He's big and slow — 2.5deg max lean, longer transition.
  const rotate = x * 2.5;
  const translateX = x * 4;

  return (
    <div
      className={cn('relative select-none pointer-events-none', className)}
      style={{
        transform: `translateX(${translateX}px) rotate(${rotate}deg)`,
        transition: 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
        transformOrigin: '50% 95%',
      }}
    >
      <img
        src="/svg/stay-puft.svg"
        alt=""
        aria-hidden
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain"
      />

      {/* Blink overlays — small black bars over each eye.
          The eye positions on stay-puft.svg sit roughly around 41% / 48% horizontally,
          ~26% vertically. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <span
          className="absolute left-[39%] top-[25%] h-[2.5%] w-[4%] origin-center rounded-[40%] bg-[#0B0B16] animate-blink"
        />
        <span
          className="absolute left-[49%] top-[25%] h-[2.5%] w-[4%] origin-center rounded-[40%] bg-[#0B0B16] animate-blink"
          style={{ animationDelay: '0.12s' }}
        />
      </div>
    </div>
  );
}
