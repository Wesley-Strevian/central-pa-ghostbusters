import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface Props {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  backHref?: string;
  backLabel?: string;
  actions?: ReactNode;
  className?: string;
  backgroundImage?: string;
  backgroundAlt?: string;
  tint?: 'default' | 'warm' | 'cold' | 'pink';
}

const tintGradients: Record<NonNullable<Props['tint']>, string> = {
  default:
    'linear-gradient(180deg, rgba(5,6,10,0.55) 0%, rgba(5,6,10,0.92) 100%)',
  warm:
    'linear-gradient(180deg, rgba(20,4,2,0.62) 0%, rgba(5,6,10,0.95) 100%)',
  cold:
    'linear-gradient(180deg, rgba(4,18,36,0.65) 0%, rgba(5,6,10,0.95) 100%)',
  pink:
    'linear-gradient(180deg, rgba(40,4,30,0.6) 0%, rgba(5,6,10,0.95) 100%)',
};

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  backHref,
  backLabel = 'Back',
  actions,
  className,
  backgroundImage,
  backgroundAlt,
  tint = 'default',
}: Props) {
  return (
    <header
      className={cn(
        'relative isolate overflow-hidden border-b border-border/60 pt-16 pb-14 md:pt-28 md:pb-24',
        className
      )}
    >
      {backgroundImage && (
        <>
          <Image
            src={backgroundImage}
            alt={backgroundAlt ?? ''}
            fill
            priority
            sizes="100vw"
            className="-z-10 object-cover opacity-40 mix-blend-luminosity"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{ background: tintGradients[tint] }}
          />
        </>
      )}
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-proton-500/60 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[260px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_top,rgba(0,245,129,0.16),transparent_60%)]" />

      <div className="container-prose relative flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          {backHref && (
            <Link
              href={backHref}
              className="mb-4 inline-flex items-center gap-1 text-xs font-mono uppercase tracking-widest text-muted hover:text-foreground"
            >
              <ChevronLeft size={14} />
              {backLabel}
            </Link>
          )}
          {eyebrow && (
            <span className="section-eyebrow">
              <span className="h-1.5 w-1.5 animate-proton-pulse rounded-full bg-ecto-400" />
              {eyebrow}
            </span>
          )}
          <h1 className="mt-4 font-display text-4xl font-black leading-[1.04] tracking-tight text-foreground text-balance md:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-2xl text-muted md:text-lg">{subtitle}</p>
          )}
        </div>
        {actions && <div className="flex shrink-0 gap-2">{actions}</div>}
      </div>
    </header>
  );
}
