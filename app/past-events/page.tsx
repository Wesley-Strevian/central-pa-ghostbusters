import Link from 'next/link';
import { PageHeader } from '@/components/ui/PageHeader';
import { EventCard } from '@/components/ui/EventCard';
import { getPastEvents } from '@/lib/data';
import { formatEventDate } from '@/lib/utils';
import { LibraryGhost } from '@/components/illustrations/LibraryGhost';

export const revalidate = 300;

export const metadata = {
  title: 'Past events archive',
  description:
    'Fifteen years of parades, conventions, fundraisers, and school visits across Central PA.',
};

export default async function PastEventsPage() {
  const events = await getPastEvents();

  // Group by year
  const grouped = events.reduce<Record<string, typeof events>>((acc, e) => {
    const y = new Date(e.startsAt).getFullYear().toString();
    (acc[y] ||= []).push(e);
    return acc;
  }, {});
  const years = Object.keys(grouped).sort((a, b) => Number(b) - Number(a));

  return (
    <>
      <PageHeader
        eyebrow="Containment Archive"
        title="Past events"
        subtitle="Every parade, convention, fundraiser and school visit we've logged. Dust on the files — still warm from the packs."
      />

      <section className="container-prose relative py-16">
        {/* Library Ghost — "this is your warning" for loud talkers in the archive */}
        <div className="pointer-events-none absolute right-[2%] top-2 hidden h-56 opacity-40 md:block lg:right-[6%] lg:h-64">
          <LibraryGhost />
        </div>
        {/* Year sidebar */}
        <div className="grid gap-10 md:grid-cols-[auto_1fr]">
          <aside className="md:sticky md:top-24 md:h-fit">
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted">
              Index
            </div>
            <ul className="mt-3 flex flex-row gap-2 overflow-x-auto md:flex-col md:gap-1">
              {years.map((y) => (
                <li key={y}>
                  <a
                    href={`#y-${y}`}
                    className="block rounded-md border border-border px-3 py-2 font-display text-sm transition-colors hover:border-proton-400 hover:text-proton-300 md:border-transparent md:border-l-2 md:rounded-none md:hover:bg-transparent"
                  >
                    {y}
                    <span className="ml-2 text-xs text-muted">
                      {grouped[y].length}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          <div className="space-y-14">
            {years.map((y) => (
              <section key={y} id={`y-${y}`}>
                <div className="mb-6 flex items-baseline justify-between border-b border-border/60 pb-2">
                  <h2 className="font-display text-3xl font-black tracking-tight">
                    {y}
                  </h2>
                  <span className="font-mono text-xs uppercase tracking-widest text-muted">
                    {grouped[y].length} logged
                  </span>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  {grouped[y].map((e) => (
                    <article
                      key={e._id}
                      className="card relative flex flex-col overflow-hidden p-6 transition-all hover:border-proton-500/40"
                    >
                      <time className="font-mono text-[11px] uppercase tracking-widest text-muted">
                        {formatEventDate(e.startsAt, {
                          weekday: undefined,
                          year: undefined,
                        })}
                      </time>
                      <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                        <Link
                          href={`/events/${e.slug.current}`}
                          className="hover:text-proton-300"
                        >
                          {e.title}
                        </Link>
                      </h3>
                      <div className="mt-1 text-sm text-muted">
                        {[e.location, e.city].filter(Boolean).join(', ')}
                      </div>
                      {e.summary && (
                        <p className="mt-3 text-sm text-muted line-clamp-3">
                          {e.summary}
                        </p>
                      )}
                      {e.tags && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {e.tags.slice(0, 3).map((t) => (
                            <span key={t} className="chip">
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
