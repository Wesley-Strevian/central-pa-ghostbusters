import Link from 'next/link';
import { PageHeader } from '@/components/ui/PageHeader';
import { EventCard } from '@/components/ui/EventCard';
import { EventsFilterBar } from './filter-bar';
import { getUpcomingEvents } from '@/lib/data';
import { ArrowRight } from 'lucide-react';

export const revalidate = 60;

export const metadata = {
  title: 'Upcoming events',
  description:
    'Every confirmed appearance, parade, convention and charity fundraiser on the Central PA Ghostbusters calendar.',
};

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const params = await searchParams;
  const events = await getUpcomingEvents();

  const filtered = events.filter((e) => {
    if (params.category && params.category !== 'all' && e.category !== params.category) return false;
    if (params.q) {
      const q = params.q.toLowerCase();
      const haystack = `${e.title} ${e.location ?? ''} ${e.city ?? ''} ${e.summary ?? ''}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  return (
    <>
      <PageHeader
        eyebrow="Mission Schedule"
        title="Upcoming events"
        subtitle="Where to find the Ecto-1, the crew, and your chance for a photo op. RSVP early — we fill up fast."
        actions={
          <Link href="/book" className="btn-primary">
            Book us <ArrowRight size={14} />
          </Link>
        }
      />

      <section className="container-prose py-12">
        <EventsFilterBar />

        {filtered.length === 0 ? (
          <div className="card mt-8 grid place-items-center p-16 text-center">
            <p className="font-display text-lg">No events match those filters.</p>
            <p className="mt-2 text-sm text-muted">Try clearing filters or check past events.</p>
            <Link href="/past-events" className="btn-ghost mt-5">
              Past events archive
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((e) => (
              <EventCard key={e._id} event={e} />
            ))}
          </div>
        )}

        <div className="mt-20 rounded-3xl border border-border bg-surface/60 p-8 md:p-12">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <span className="section-eyebrow">
                <span className="h-1.5 w-1.5 animate-proton-pulse rounded-full bg-ecto-400" />
                Subscribe
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold md:text-3xl">
                Add our calendar to yours.
              </h3>
              <p className="mt-2 max-w-xl text-muted">
                Get confirmed events pushed straight to your iCal / Google Calendar. No spam, no tracking, just ghosts.
              </p>
            </div>
            <Link href="/events.ics" className="btn-primary shrink-0">
              Subscribe (.ics)
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
