import Link from 'next/link';
import { Garraka } from '@/components/illustrations/Garraka';

// Frozen Empire (2024) themed 404 — containment breach, ice creeping in.
export default function NotFound() {
  return (
    <section className="relative isolate min-h-[80vh] overflow-hidden bg-[#05111e]">
      {/* Deep blue gradient */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(120,200,255,0.22), transparent 60%), linear-gradient(180deg, #061e38 0%, #04111e 60%, #020914 100%)',
        }}
      />
      {/* Falling snow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60">
        {Array.from({ length: 60 }).map((_, i) => {
          const x = (i * 37) % 100;
          const delay = (i * 0.31) % 7;
          const dur = 6 + (i % 5);
          const size = 1 + (i % 3) * 0.8;
          return (
            <span
              key={i}
              className="absolute block rounded-full bg-white animate-snowfall"
              style={
                {
                  left: `${x}%`,
                  top: '-6px',
                  width: `${size}px`,
                  height: `${size}px`,
                  opacity: 0.55 + (i % 4) * 0.1,
                  '--fall-dur': `${dur}s`,
                  '--fall-delay': `${delay}s`,
                } as React.CSSProperties
              }
            />
          );
        })}
      </div>

      {/* Frost on edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 40% at 50% 50%, transparent 40%, rgba(180,220,255,0.18) 75%, rgba(255,255,255,0.5) 100%)',
          mixBlendMode: 'screen',
          opacity: 0.35,
        }}
      />

      {/* Ice crack SVG overlay */}
      <svg
        aria-hidden
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full mix-blend-screen opacity-70"
      >
        <defs>
          <linearGradient id="crack" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#BEFAFF" />
            <stop offset="100%" stopColor="#3B9CFF" />
          </linearGradient>
        </defs>
        <g stroke="url(#crack)" strokeWidth="1.5" fill="none" opacity="0.85">
          <path d="M0 120 L320 260 L540 180 L880 340 L1120 200 L1440 380" />
          <path d="M200 0 L280 140 L220 260 L360 380 L300 540 L480 640" />
          <path d="M1440 0 L1200 180 L1320 320 L1100 460 L1240 620" />
          <path d="M0 900 L200 700 L140 560 L320 440 L260 300" />
          <path d="M720 900 L680 720 L820 580 L760 420 L900 300" />
          <path d="M540 180 L620 280" />
          <path d="M880 340 L940 440" />
          <path d="M220 260 L140 340" />
          <path d="M1320 320 L1380 420" />
        </g>
        <g stroke="#ffffff" strokeWidth="0.5" fill="none" opacity="0.5">
          <path d="M540 180 L560 220 L600 210" />
          <path d="M880 340 L920 360 L940 400" />
          <path d="M1100 460 L1140 480 L1160 500" />
          <path d="M260 300 L280 340 L320 340" />
        </g>
      </svg>

      {/* Garraka */}
      <div className="pointer-events-none absolute right-[4%] top-[10%] hidden h-[420px] md:block md:h-[520px]">
        <div className="animate-ghost-float" style={{ animationDuration: '8s' }}>
          <Garraka />
        </div>
      </div>
      <div className="pointer-events-none absolute left-1/2 top-[6%] h-[300px] -translate-x-1/2 md:hidden">
        <div className="animate-ghost-float" style={{ animationDuration: '8s' }}>
          <Garraka />
        </div>
      </div>

      <div className="container-narrow relative py-28 md:py-40">
        <div className="max-w-2xl">
          <span
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.28em]"
            style={{ color: '#9FE0FF' }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#9FE0FF] animate-proton-pulse" />
            Containment Breach · Protocol: Frozen Empire
          </span>
          <h1
            className="mt-5 font-display text-7xl font-black tracking-tight md:text-9xl"
            style={{
              color: '#DCF2FF',
              textShadow:
                '0 0 40px rgba(120,200,255,0.55), 0 2px 0 rgba(0,0,0,0.6)',
            }}
          >
            <span
              className="relative inline-block"
              style={{
                background: 'linear-gradient(180deg, #ffffff 0%, #7FC7FF 60%, #2F75C9 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              404
            </span>
          </h1>
          <p
            className="mt-4 max-w-xl text-pretty md:text-lg"
            style={{ color: '#B6DCF5' }}
          >
            The page you&rsquo;re looking for has been flash-frozen by Garraka
            and the temperature is still dropping. Our crew is working on
            containment, but in the meantime — try one of these.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="btn inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold uppercase tracking-wider transition-all"
              style={{
                background:
                  'linear-gradient(180deg, #BDE5FF 0%, #4FA8FF 100%)',
                color: '#042040',
                boxShadow:
                  '0 0 40px rgba(120,200,255,0.45), 0 4px 0 rgba(0,0,0,0.2)',
              }}
            >
              Return to HQ
            </Link>
            <Link
              href="/events"
              className="btn inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold uppercase tracking-wider"
              style={{
                borderColor: 'rgba(180,220,255,0.35)',
                color: '#DCF2FF',
              }}
            >
              Upcoming events
            </Link>
            <Link
              href="/contact"
              className="btn inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold uppercase tracking-wider"
              style={{
                borderColor: 'rgba(180,220,255,0.35)',
                color: '#DCF2FF',
              }}
            >
              Report the leak
            </Link>
          </div>

          {/* Temp gauge */}
          <div
            className="mt-10 max-w-md overflow-hidden rounded-xl border p-4"
            style={{
              borderColor: 'rgba(180,220,255,0.25)',
              background: 'rgba(6,30,56,0.5)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest" style={{ color: '#9FE0FF' }}>
              <span>Ambient temperature</span>
              <span className="text-white">-42.3°F</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
              <div
                className="h-full"
                style={{
                  width: '12%',
                  background:
                    'linear-gradient(90deg, #4FA8FF 0%, #BDE5FF 100%)',
                }}
              />
            </div>
            <div className="mt-2 text-[10px] font-mono uppercase tracking-widest" style={{ color: '#6FA8D8' }}>
              Containment integrity: critical
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
