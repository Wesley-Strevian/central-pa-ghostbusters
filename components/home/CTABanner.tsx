import Link from 'next/link';
import { ArrowRight, Flame } from 'lucide-react';
import { Slimer } from '@/components/illustrations/Slimer';
import { StayPuft } from '@/components/illustrations/StayPuft';

export function CTABanner() {
  return (
    <section className="container-prose py-20">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-elevated/60 p-8 md:p-14">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(0,245,129,0.15),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(240,138,0,0.18),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />

        <div className="pointer-events-none absolute right-2 top-4 h-28 w-24 opacity-80 md:h-40 md:w-44">
          <div className="animate-ghost-float" style={{ animationDuration: '7s' }}>
            <Slimer />
          </div>
        </div>
        <div className="pointer-events-none absolute -left-2 bottom-0 h-24 w-20 opacity-70 md:h-32 md:w-28">
          <div className="animate-ghost-float" style={{ animationDelay: '1.5s', animationDuration: '9s' }}>
            <StayPuft />
          </div>
        </div>

        <div className="relative max-w-2xl">
          <span className="section-eyebrow">
            <Flame size={12} className="text-proton-400" />
            Book the crew
          </span>
          <h2 className="mt-4 section-title text-foreground text-balance">
            Parade, fundraiser, or private event? We’ll roll up in the Ecto-1.
          </h2>
          <p className="mt-3 max-w-xl text-muted md:text-lg">
            We book 3–6 months out. Non-profits get priority, and every booking
            splits proceeds with our charity partners.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/book" className="btn-primary group">
              Book an appearance
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link href="/contact" className="btn-ghost">
              Just a question
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
