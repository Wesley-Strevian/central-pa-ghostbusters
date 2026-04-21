import Link from 'next/link';
import { PageHeader } from '@/components/ui/PageHeader';
import { getNews } from '@/lib/data';
import { ArrowUpRight } from 'lucide-react';
import { Slimer } from '@/components/illustrations/Slimer';

export const revalidate = 60;

export const metadata = {
  title: 'News & dispatches',
  description:
    'Crew dispatches, event recaps, gear build logs, and milestone posts from the Central PA Ghostbusters.',
};

function fmt(iso: string) {
  const d = new Date(iso);
  return {
    short: d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
    iso: d.toISOString().slice(0, 10),
  };
}

export default async function NewsPage() {
  const posts = await getNews();
  const [latest, ...rest] = posts;

  return (
    <>
      <PageHeader
        eyebrow="Dispatches"
        title="News, build logs, and field notes."
        subtitle="What the crew is working on between parades. New posts roughly every two weeks."
      />

      <section className="container-prose relative py-12">
        {/* Slimer hovering over the dispatches */}
        <div className="pointer-events-none absolute -top-10 right-4 hidden h-28 w-32 md:block lg:right-10 lg:h-36 lg:w-44 opacity-90">
          <div className="animate-ghost-float" style={{ animationDelay: '1.2s' }}>
            <Slimer />
          </div>
        </div>
        {latest && (
          <Link
            href={`/news/${latest.slug.current}`}
            className="card group relative grid gap-6 overflow-hidden p-6 transition-all hover:border-proton-500/40 hover:shadow-proton-glow md:grid-cols-[1fr_1.2fr] md:p-10"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gradient-to-br from-proton-500/15 via-surface to-ecto-500/15 md:aspect-auto">
              <div className="absolute inset-0 grid-bg opacity-50" />
              <div className="absolute inset-0 grid place-items-center">
                <span className="font-display text-6xl font-black text-foreground/10 md:text-8xl">
                  #LATEST
                </span>
              </div>
            </div>
            <div className="flex flex-col justify-between">
              <div>
                <span className="section-eyebrow">
                  <span className="h-1.5 w-1.5 animate-proton-pulse rounded-full bg-ecto-400" />
                  Latest dispatch
                </span>
                <h2 className="mt-3 font-display text-2xl font-black leading-tight text-foreground md:text-4xl">
                  {latest.title}
                </h2>
                {latest.excerpt && (
                  <p className="mt-3 text-muted md:text-lg">{latest.excerpt}</p>
                )}
              </div>
              <div className="mt-6 flex items-center justify-between text-sm">
                <div className="flex items-center gap-3 text-muted">
                  {latest.author && (
                    <span className="font-display font-semibold text-foreground">
                      {latest.author.name}
                    </span>
                  )}
                  <time
                    dateTime={fmt(latest.publishedAt).iso}
                    className="font-mono text-xs uppercase tracking-widest"
                  >
                    {fmt(latest.publishedAt).short}
                  </time>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-widest text-proton-300">
                  Read <ArrowUpRight size={14} />
                </span>
              </div>
            </div>
          </Link>
        )}

        <h2 className="mt-16 mb-6 font-display text-sm font-bold uppercase tracking-widest text-proton-400">
          More dispatches
        </h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <Link
              key={p._id}
              href={`/news/${p.slug.current}`}
              className="card group flex flex-col overflow-hidden p-6 transition-all hover:-translate-y-1 hover:border-proton-500/40"
            >
              <div className="flex items-center justify-between text-xs text-muted">
                <time className="font-mono uppercase tracking-widest">
                  {fmt(p.publishedAt).short}
                </time>
                {p.tags?.[0] && <span className="chip">{p.tags[0]}</span>}
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-foreground group-hover:text-proton-300">
                {p.title}
              </h3>
              {p.excerpt && (
                <p className="mt-2 text-sm text-muted line-clamp-3">{p.excerpt}</p>
              )}
              <span className="mt-auto inline-flex items-center gap-1 pt-5 font-mono text-xs uppercase tracking-widest text-muted group-hover:text-proton-300">
                Read post <ArrowUpRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
