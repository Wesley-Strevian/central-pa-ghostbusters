import Link from 'next/link';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { AlertTicker } from '@/components/ui/AlertTicker';
import { ProtonStream } from '@/components/ui/ProtonStream';
import { Slimer } from '@/components/illustrations/Slimer';
import { StayPuft } from '@/components/illustrations/StayPuft';
import { LibraryGhost } from '@/components/illustrations/LibraryGhost';
import { PkeMeter } from '@/components/illustrations/PkeMeter';
import type { HomePage } from '@/sanity/types';

export function Hero({ hero }: { hero: HomePage['hero'] }) {
  return (
    <section className="relative isolate overflow-hidden pt-10 pb-24 md:pt-20 md:pb-32">
      {/* BG layers */}
      <div className="absolute inset-0 -z-10 grid-bg opacity-60" />
      <div className="absolute inset-0 -z-10 bg-hero-radial" />
      <div
        aria-hidden
        className="absolute left-1/2 top-10 -z-10 h-[620px] w-[820px] -translate-x-1/2 rounded-[100%] bg-conic"
      />

      {/* Floating ghost cameos */}
      <div className="pointer-events-none absolute left-[4%] top-[14%] h-24 w-20 opacity-75 md:h-36 md:w-28">
        <div className="animate-ghost-float" style={{ animationDelay: '0s', animationDuration: '7s' }}>
          <LibraryGhost />
        </div>
      </div>
      <div className="pointer-events-none absolute right-[3%] top-[20%] h-28 w-24 opacity-70 md:h-44 md:w-36">
        <div className="animate-ghost-float" style={{ animationDelay: '1.2s', animationDuration: '8s' }}>
          <StayPuft />
        </div>
      </div>
      <div className="pointer-events-none absolute left-[10%] bottom-[12%] hidden h-16 w-14 opacity-55 sm:block md:h-20 md:w-16">
        <div className="animate-ghost-float" style={{ animationDelay: '2.4s', animationDuration: '9s' }}>
          <LibraryGhost />
        </div>
      </div>

      {/* Slimer cameo */}
      <div className="pointer-events-none absolute right-[8%] bottom-[14%] hidden h-24 w-28 md:block md:h-32 md:w-40 opacity-90">
        <div className="animate-ghost-float" style={{ animationDelay: '1.8s', animationDuration: '7s' }}>
          <Slimer />
        </div>
      </div>

      {/* PKE meter cameo */}
      <div className="pointer-events-none absolute left-[6%] bottom-[12%] hidden h-16 md:block md:h-24 opacity-70">
        <PkeMeter />
      </div>

      <div className="container-prose relative">
        {!!hero.alertTicker?.length && (
          <div className="mx-auto mb-8 max-w-xl">
            <AlertTicker messages={hero.alertTicker} />
          </div>
        )}

        <div className="mx-auto max-w-4xl text-center">
          {hero.eyebrow && (
            <span className="section-eyebrow justify-center">
              <span className="h-1.5 w-1.5 animate-proton-pulse rounded-full bg-ecto-400" />
              {hero.eyebrow}
            </span>
          )}
          <h1 className="mt-6 font-display text-5xl font-black leading-[1.04] tracking-tight text-foreground text-balance sm:text-6xl md:text-7xl lg:text-8xl">
            <span className="shimmer-text">{hero.title}</span>
          </h1>
          {hero.subtitle && (
            <p className="mx-auto mt-6 max-w-2xl text-base text-muted md:text-lg text-pretty">
              {hero.subtitle}
            </p>
          )}

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {hero.primaryCta && (
              <Link href={hero.primaryCta.href} className="btn-primary group">
                {hero.primaryCta.label}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
            {hero.secondaryCta && (
              <Link href={hero.secondaryCta.href} className="btn-ghost group">
                <PlayCircle size={16} />
                {hero.secondaryCta.label}
              </Link>
            )}
          </div>

          <div className="mt-12 flex items-center justify-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-muted">
            <span className="h-px w-10 bg-border" />
            Operational since 2009
            <span className="h-px w-10 bg-border" />
          </div>
        </div>
      </div>

      <div className="mt-16">
        <ProtonStream />
      </div>
    </section>
  );
}
