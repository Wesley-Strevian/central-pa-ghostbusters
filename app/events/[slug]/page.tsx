import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PortableText } from '@portabletext/react';
import {
  Calendar,
  Clock,
  MapPin,
  Ticket,
  ArrowLeft,
  ArrowUpRight,
  Share2,
} from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { EventCard } from '@/components/ui/EventCard';
import {
  getEventBySlug,
  getUpcomingEvents,
  getPastEvents,
} from '@/lib/data';
import {
  formatEventDate,
  formatEventTime,
  eventCategoryLabel,
} from '@/lib/utils';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return { title: 'Event not found' };
  return {
    title: event.title,
    description: event.summary,
  };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  const isPast = new Date(event.startsAt) < new Date();
  const [upcoming, past] = await Promise.all([getUpcomingEvents(), getPastEvents()]);
  const related = [...upcoming, ...past]
    .filter((e) => e._id !== event._id && e.category === event.category)
    .slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow={eventCategoryLabel(event.category)}
        title={event.title}
        subtitle={event.summary}
        backHref={isPast ? '/past-events' : '/events'}
        backLabel={isPast ? 'All past events' : 'All upcoming events'}
        actions={
          event.rsvpUrl ? (
            <a
              href={event.rsvpUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              RSVP <ArrowUpRight size={14} />
            </a>
          ) : null
        }
      />

      <section className="container-prose py-12">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            {event.description ? (
              <div className="prose prose-invert prose-lg max-w-none prose-headings:font-display prose-a:text-proton-300">
                <PortableText value={event.description} />
              </div>
            ) : (
              <div className="prose prose-invert max-w-none">
                <p>
                  We&rsquo;ll be on site the full duration — photo ops, meet & greets,
                  and the usual ghost-trap demo on the hour. Bring the kids and a
                  camera. If you have costume questions, just ask: we love talking
                  shop.
                </p>
                <p>
                  Donations go to our charity partners. Every dollar is logged and
                  reported publicly on our year-end impact page.
                </p>
              </div>
            )}

            {event.recap && (
              <div className="mt-10 rounded-2xl border border-border bg-surface/60 p-6 md:p-8">
                <h2 className="font-display text-2xl font-bold">Field recap</h2>
                <div className="prose prose-invert mt-4 max-w-none">
                  <PortableText value={event.recap} />
                </div>
              </div>
            )}
          </div>

          <aside>
            <div className="card sticky top-24 flex flex-col gap-5 p-6">
              <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-muted">
                <span
                  className={
                    isPast
                      ? 'chip !border-muted/30'
                      : 'chip !border-ecto-400/40 !text-ecto-300'
                  }
                >
                  {isPast ? 'Completed' : event.status ?? 'Confirmed'}
                </span>
              </div>

              <Row
                icon={<Calendar size={16} />}
                label="Date"
                value={formatEventDate(event.startsAt)}
              />
              <Row
                icon={<Clock size={16} />}
                label="Time"
                value={
                  event.endsAt
                    ? `${formatEventTime(event.startsAt)} – ${formatEventTime(event.endsAt)}`
                    : formatEventTime(event.startsAt)
                }
              />
              <Row
                icon={<MapPin size={16} />}
                label="Location"
                value={
                  <div className="flex flex-col">
                    <span>{event.location}</span>
                    {(event.city || event.address) && (
                      <span className="text-xs text-muted">
                        {[event.address, event.city, event.state]
                          .filter(Boolean)
                          .join(', ')}
                      </span>
                    )}
                  </div>
                }
              />
              {event.costToAttend && (
                <Row
                  icon={<Ticket size={16} />}
                  label="Cost"
                  value={event.costToAttend}
                />
              )}

              {!isPast && event.rsvpUrl && (
                <a
                  href={event.rsvpUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary mt-2 w-full !justify-center"
                >
                  RSVP / Tickets
                </a>
              )}
              <button className="btn-ghost w-full !justify-center">
                <Share2 size={14} /> Share event
              </button>

              {!!event.tags?.length && (
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {event.tags.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="font-display text-2xl font-bold md:text-3xl">
              More {eventCategoryLabel(event.category).toLowerCase()} events
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {related.map((e) => (
                <EventCard key={e._id} event={e} />
              ))}
            </div>
          </div>
        )}

        <div className="mt-20 flex items-center justify-between border-t border-border/60 pt-6">
          <Link
            href={isPast ? '/past-events' : '/events'}
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground"
          >
            <ArrowLeft size={14} /> {isPast ? 'Back to archive' : 'Back to events'}
          </Link>
        </div>
      </section>
    </>
  );
}

function Row({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-md border border-border bg-background/60 text-proton-300">
        {icon}
      </span>
      <div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-muted">
          {label}
        </div>
        <div className="mt-0.5 text-sm text-foreground">{value}</div>
      </div>
    </div>
  );
}
