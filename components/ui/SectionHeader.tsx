import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface Props {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className,
}: Props) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        align === 'center' && 'items-center text-center',
        className
      )}
    >
      {eyebrow && (
        <span className="section-eyebrow">
          <span className="h-1.5 w-1.5 animate-proton-pulse rounded-full bg-ecto-400" />
          {eyebrow}
        </span>
      )}
      <h2 className="section-title text-foreground text-balance">{title}</h2>
      {subtitle && (
        <p className="max-w-2xl text-muted text-pretty md:text-lg">{subtitle}</p>
      )}
    </div>
  );
}
