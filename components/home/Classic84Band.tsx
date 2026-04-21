'use client';

import { Ecto1 } from '@/components/illustrations/Ecto1';
import { StayPuft } from '@/components/illustrations/StayPuft';
import { LibraryGhost } from '@/components/illustrations/LibraryGhost';
import { Slimer } from '@/components/illustrations/Slimer';

// Classic '84 tribute — NYC neon night, Ecto-1 rolling through, Stay-Puft tower shadow.
// Fan-homage composition; all artwork original transformative vectors.
export function Classic84Band() {
  return (
    <section className="relative overflow-hidden border-y border-border/60">
      {/* Sky gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #0b0522 0%, #2a0a4e 30%, #5c1550 60%, #b73b52 80%, #f0a83a 100%)',
        }}
      />
      {/* City skyline silhouette */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-56 w-full md:h-72"
        aria-hidden
      >
        <defs>
          <linearGradient id="sky-glow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#240426" stopOpacity="0" />
            <stop offset="100%" stopColor="#050317" />
          </linearGradient>
        </defs>
        <g fill="#04020f">
          <rect x="0" y="100" width="60" height="120" />
          <rect x="58" y="70" width="40" height="150" />
          <rect x="96" y="90" width="60" height="130" />
          <rect x="154" y="40" width="28" height="180" />
          <rect x="178" y="86" width="70" height="134" />
          <rect x="244" y="58" width="50" height="162" />
          <polygon points="294,40 310,0 326,40 326,220 294,220" />
          <rect x="324" y="84" width="80" height="136" />
          <rect x="402" y="52" width="36" height="168" />
          <rect x="436" y="100" width="90" height="120" />
          <rect x="524" y="60" width="42" height="160" />
          <rect x="564" y="92" width="66" height="128" />
          <polygon points="630,20 648,0 666,20 666,220 630,220" />
          <rect x="664" y="68" width="54" height="152" />
          <rect x="716" y="96" width="70" height="124" />
          <rect x="784" y="50" width="40" height="170" />
          <rect x="822" y="86" width="76" height="134" />
          <rect x="896" y="62" width="34" height="158" />
          <rect x="928" y="90" width="90" height="130" />
          <polygon points="1018,40 1038,0 1058,40 1058,220 1018,220" />
          <rect x="1056" y="72" width="60" height="148" />
          <rect x="1114" y="100" width="74" height="120" />
          <rect x="1186" y="58" width="38" height="162" />
          <rect x="1222" y="88" width="60" height="132" />
          <rect x="1280" y="72" width="40" height="148" />
          <rect x="1318" y="96" width="80" height="124" />
          <rect x="1396" y="68" width="44" height="152" />
        </g>
        {/* Tiny lit windows */}
        <g fill="#FFD84D" opacity="0.8">
          {Array.from({ length: 120 }).map((_, i) => {
            const x = (i * 37) % 1440;
            const y = 60 + ((i * 13) % 150);
            return <rect key={i} x={x} y={y} width="2" height="2" />;
          })}
        </g>
        <rect x="0" y="0" width="1440" height="220" fill="url(#sky-glow)" />
      </svg>

      {/* Moon */}
      <div className="absolute right-[10%] top-8 h-20 w-20 rounded-full bg-[#FFE7A3] opacity-90 blur-[1px] md:right-[18%] md:h-28 md:w-28"
        style={{ boxShadow: '0 0 90px #FFD67A, 0 0 20px #fff' }}
      />

      {/* Stay-Puft towering over the skyline */}
      <div className="pointer-events-none absolute -right-6 bottom-10 h-[340px] w-[200px] md:right-[4%] md:h-[420px] md:w-[260px]">
        <div className="animate-ghost-float">
          <StayPuft />
        </div>
        {/* Shadow */}
        <div className="absolute -bottom-6 left-1/2 h-8 w-[240px] -translate-x-1/2 rounded-full bg-black/60 blur-md" />
      </div>

      {/* Floating Slimer */}
      <div className="pointer-events-none absolute left-[8%] top-10 hidden h-20 md:block md:top-20 md:h-28">
        <div className="animate-ghost-float" style={{ animationDelay: '1.4s' }}>
          <Slimer />
        </div>
      </div>

      {/* Library Ghost ghost over skyline */}
      <div className="pointer-events-none absolute left-[40%] top-0 hidden h-32 md:block md:h-40 opacity-70">
        <div className="animate-ghost-float" style={{ animationDelay: '2.8s' }}>
          <LibraryGhost />
        </div>
      </div>

      {/* Content */}
      <div className="container-prose relative py-20 md:py-28">
        <span className="section-eyebrow !text-[#FFD84D]">
          <span className="h-1.5 w-1.5 animate-proton-pulse rounded-full bg-[#FFD84D]" />
          Classic Mode · Est. 1984
        </span>
        <h2 className="mt-4 max-w-3xl font-display text-4xl font-black tracking-tight text-foreground text-balance md:text-5xl lg:text-6xl">
          We grew up on a{' '}
          <span
            style={{
              background: 'linear-gradient(90deg, #ff2d2d, #ff7a00, #ffd84d)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            1984 movie
          </span>{' '}
          and never quite came down.
        </h2>
        <p className="mt-4 max-w-2xl text-foreground/80 md:text-lg">
          The Ecto-1. The firehouse. The pack strapped to the back. Stay-Puft
          walking down Central Park West. Our crew is every kid who saw it in a
          theater, a living room, or a sleepover — and decided one day they&rsquo;d
          build it themselves.
        </p>

        {/* Ecto-1 rolling through */}
        <div className="pointer-events-none relative mt-12 h-[120px] md:h-[160px] lg:h-[200px]">
          <div className="absolute left-0 w-[340px] animate-ecto-drive md:w-[440px] lg:w-[520px]">
            <Ecto1 />
          </div>
          {/* Road */}
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#FFD84D]/60" />
        </div>

        {/* Marquee lights */}
        <div className="mt-6 flex items-center gap-3 overflow-hidden text-[10px] font-mono uppercase tracking-[0.3em] text-[#FFD84D]/90">
          <span className="h-px w-10 bg-[#FFD84D]/60" />
          1984 · GBII · Afterlife · Frozen Empire · All eras, one crew
          <span className="h-px w-10 bg-[#FFD84D]/60" />
        </div>
      </div>
    </section>
  );
}
