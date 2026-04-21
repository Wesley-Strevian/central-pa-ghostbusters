import { cn } from '@/lib/utils';

interface Props {
  className?: string;
  withText?: boolean;
}

export function Logo({ className, withText = true }: Props) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div className="relative h-10 w-10 shrink-0">
        <img
          src="/svg/logo-noghost.svg"
          alt="Central PA Ghostbusters"
          className="h-10 w-10 object-contain"
          loading="eager"
          decoding="sync"
        />
      </div>
      {withText && (
        <div className="flex flex-col leading-tight">
          <span className="font-display text-[11px] uppercase tracking-[0.24em] text-muted">
            Central PA
          </span>
          <span className="font-display text-base font-bold uppercase tracking-wider text-foreground">
            Ghostbusters
          </span>
        </div>
      )}
    </div>
  );
}
