'use client';

import { cn } from '@/lib/utils';

/**
 * PKE Meter — periodic ping.
 * A faint green scanner beam sweeps across the display every 1.4s, and a
 * subtle alert ring pulses when it detects something.
 */
export function PkeMeter({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'relative select-none pointer-events-none animate-pke-ping [will-change:transform]',
        className
      )}
    >
      <img
        src="/svg/pke-meter.svg"
        alt=""
        aria-hidden
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain"
      />
      {/* Alert ring — pulses to signal a ping. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 animate-proton-pulse rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(155,255,120,0.22) 0%, transparent 55%)',
          filter: 'blur(8px)',
        }}
      />
    </div>
  );
}
