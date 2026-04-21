import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EventCard } from '@/components/ui/EventCard';
import type { Event } from '@/sanity/types';

export function UpcomingEventsSection({ events }: { events: Event[] }) {
  if (!events.length) return null;

  const [featured, ...rest] = events;

  return (
    <section className="container-prose py-20 md:py-28">
      <div className="flex items-end justify-between gap-6">
        <SectionHeader
          eyebrow="Next Response"
          title="Upcoming events"
          subtitle="Catch us on the parade route, at the convention hall, or outside the nearest haunted library."
        />
        <Link
          href="/events"
          className="hidden md:inline-flex link-underline text-sm font-medium"
        >
          All events <ArrowUpRight size={14} />
        </Link>
      </div>

      <div className="mt-10 grid gap-5">
        {featured && <EventCard event={featured} variant="featured" />}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.slice(0, 3).map((e) => (
            <EventCard key={e._id} event={e} />
          ))}
        </div>
      </div>

      <div className="mt-8 flex justify-center md:hidden">
        <Link href="/events" className="btn-ghost">
          See all events
        </Link>
      </div>
    </section>
  );
}
