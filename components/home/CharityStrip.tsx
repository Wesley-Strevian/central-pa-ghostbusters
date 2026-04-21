import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Marquee } from '@/components/ui/Marquee';
import type { Charity } from '@/sanity/types';

export function CharityStrip({ charities }: { charities: Charity[] }) {
  if (!charities.length) return null;

  const items = (
    <>
      {charities.map((c) => (
        <div
          key={c._id}
          className="flex items-center gap-3 font-display text-lg uppercase tracking-widest text-muted transition-colors hover:text-proton-300"
        >
          <Heart size={14} className="text-proton-400" />
          {c.name}
          <span className="font-mono text-[11px] text-ecto-400">
            {typeof c.totalRaised === 'number'
              ? `$${(c.totalRaised / 1000).toFixed(1)}K+ raised`
              : ''}
          </span>
          <span className="mx-4 h-1.5 w-1.5 rounded-full bg-border" />
        </div>
      ))}
    </>
  );

  return (
    <section className="relative border-y border-border/60 bg-surface/40 py-8">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />

      <div className="container-prose mb-4 flex items-center justify-between">
        <span className="section-eyebrow">
          <span className="h-1.5 w-1.5 animate-proton-pulse rounded-full bg-ecto-400" />
          Charity partners
        </span>
        <Link
          href="/donate"
          className="link-underline text-xs font-mono uppercase tracking-widest"
        >
          See impact →
        </Link>
      </div>

      <Marquee speed={55}>{items}</Marquee>
    </section>
  );
}
