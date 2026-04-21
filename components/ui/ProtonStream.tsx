import { cn } from '@/lib/utils';

interface Props {
  className?: string;
  reversed?: boolean;
}

export function ProtonStream({ className, reversed = false }: Props) {
  return (
    <div className={cn('pointer-events-none relative h-px w-full', className)}>
      <div
        className={cn(
          'absolute inset-0',
          reversed
            ? 'bg-gradient-to-l from-transparent via-proton-400 to-transparent'
            : 'bg-gradient-to-r from-transparent via-proton-400 to-transparent'
        )}
      />
      <div
        className="absolute inset-0 blur-sm opacity-80"
        style={{
          background: `linear-gradient(${reversed ? 'to left' : 'to right'}, transparent, #F08A00, transparent)`,
        }}
      />
    </div>
  );
}
