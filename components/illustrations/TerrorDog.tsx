'use client';

import { useCursor } from '@/lib/useCursor';
import { cn } from '@/lib/utils';

/**
 * Terror Dog — watches the cursor with a slight growl shudder and glowing eyes.
 */
export function TerrorDog({ className }: { className?: string }) {
  const { x, y } = useCursor();
  const translateX = x * 4;
  const translateY = y * 2;

  return (
    <div
      className={cn('relative select-none pointer-events-none', className)}
      style={{
        transform: `translate(${translateX}px, ${translateY}px)`,
        transition: 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <img
        src="/svg/terror-dog.svg"
        alt=""
        aria-hidden
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain animate-shiver"
      />
      {/* Glowing eye haze — positions tuned for /svg/terror-dog.svg */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-[78%] top-[38%] h-2 w-2 -translate-x-1/2 rounded-full bg-[#FFD36A] animate-proton-pulse"
        style={{ boxShadow: '0 0 14px #FF7A00, 0 0 4px #fff' }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute left-[84%] top-[34%] h-2 w-2 -translate-x-1/2 rounded-full bg-[#FFD36A] animate-proton-pulse"
        style={{ boxShadow: '0 0 14px #FF7A00, 0 0 4px #fff', animationDelay: '0.3s' }}
      />
    </div>
  );
}
