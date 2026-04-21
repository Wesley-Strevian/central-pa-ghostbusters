import { cn } from '@/lib/utils';

export function GhostbustersCast({ className }: { className?: string }) {
  return (
    <img
      src="/svg/cast.svg"
      alt=""
      aria-hidden
      loading="lazy"
      decoding="async"
      className={cn('h-full w-full select-none pointer-events-none object-contain', className)}
    />
  );
}
