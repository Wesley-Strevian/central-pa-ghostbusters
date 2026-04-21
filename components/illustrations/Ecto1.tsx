import { cn } from '@/lib/utils';

export function Ecto1({ className }: { className?: string }) {
  return (
    <img
      src="/svg/ecto-1.svg"
      alt=""
      aria-hidden
      loading="lazy"
      decoding="async"
      className={cn('h-full w-full select-none pointer-events-none object-contain', className)}
    />
  );
}
