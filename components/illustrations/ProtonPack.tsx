'use client';

import { cn } from '@/lib/utils';

/**
 * Proton Pack — cyclotron hum.
 * A glowing orange orb pulses over the hand-built pack to imply the
 * cyclotron is charged and running.
 */
export function ProtonPack({ className }: { className?: string }) {
  return (
    <div className={cn('relative select-none pointer-events-none', className)}>
      <img
        src="/svg/proton-pack-alt.svg"
        alt=""
        aria-hidden
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain"
      />
      {/* Cyclotron hot-spot halo */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-[30%] top-[62%] h-[18%] w-[18%] -translate-x-1/2 -translate-y-1/2 rounded-full animate-proton-pulse"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255,220,140,0.55) 0%, rgba(255,120,20,0.3) 40%, transparent 70%)',
          filter: 'blur(6px)',
        }}
      />
    </div>
  );
}
