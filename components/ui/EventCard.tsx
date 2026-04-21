import Link from 'next/link';
import { MapPin, Clock, ArrowUpRight, Ticket } from 'lucide-react';
import { formatEventTime, formatMonthDay, eventCategoryLabel, cn } from '@/lib/utils';
import type { Event } from '@/sanity/types';

export function EventCard({ event, variant = 'default' }: { event: Event; variant?: 'default' | 'featured' }) {
  const { month, day, weekday } = formatMonthDay(event.startsAt);
  const href = `/events/${event.slug.current}`;
  const isPast = new Date(event.startsAt) < new Date();

  return (
    <Link
      href={href}
      className={cn(
        'card group relative flex flex-col overflow-hidden transition-all duration-300',
        'hover:-translate-y-1 hover:border-proton-500/40 hover:shadow-proton-glow',
        variant === 'featured' && 'md:flex-row'
      )}
    >
      <div
        className={cn(
          'relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-ecto-500/10 via-surface to-proton-500/10',
          variant === 'featured' && 'md:aspect-auto md:w-1/2'
        )}
      >
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,245,129,0.18),transparent_60%)]" />

        {/* Floating date badge */}
        <div className="absolute left-4 top-4 flex flex-col items-center rounded-lg border border-border/70 bg-background/80 p-2 text-center backdrop-blur-md">
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
            {weekday}
          </span>
          <span className="font-display text-2xl font-bold leading-none text-foreground">
            {day}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-proton-400">
            {month}
          </span>
        </div>

        {/* Category chip */}
        <div className="absolute right-4 top-4 flex gap-2">
          {event.status === 'tentative' && (
            <span className="chip !border-gold/40 !text-gold">Tentative</span>
          )}
          {event.status === 'cancelled' && (
            <span className="chip !border-danger-500/50 !text-danger-500">Cancelled</span>
          )}
          <span className="chip !border-ecto-400/40 !text-ecto-300">
            {eventCategoryLabel(event.category)}
          </span>
        </div>

        {/* Stream accent */}
        <div className="pointer-events-none absolute -left-10 bottom-8 h-px w-[140%] rotate-[-8deg] proton-stream opacity-0 transition-opacity group-hover:opacity-100" />
      </div>

      <div className={cn('flex flex-1 flex-col p-5', variant === 'featured' && 'md:p-8')}>
        <h3 className="font-display text-lg font-semibold leading-tight text-foreground group-hover:text-proton-300 transition-colors md:text-xl">
          {event.title}
        </h3>

        {event.summary && (
          <p className="mt-2 text-sm text-muted line-clamp-2">{event.summary}</p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={12} />
            {[event.location, event.city].filter(Boolean).join(', ')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={12} />
            {formatEventTime(event.startsAt)}
          </span>
          {event.costToAttend && (
            <span className="inline-flex items-center gap-1.5">
              <Ticket size={12} />
              {event.costToAttend}
            </span>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted group-hover:text-proton-300">
            {isPast ? 'View recap' : 'Event brief'}
          </span>
          <ArrowUpRight size={16} className="text-muted group-hover:text-proton-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </div>
    </Link>
  );
}
