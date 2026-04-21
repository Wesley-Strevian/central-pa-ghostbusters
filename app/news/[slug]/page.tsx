import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PortableText } from '@portabletext/react';
import { PageHeader } from '@/components/ui/PageHeader';
import { getPostBySlug, getNews } from '@/lib/data';
import { formatEventDate } from '@/lib/utils';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = await getPostBySlug(slug);
  if (!p) return { title: 'Post not found' };
  return {
    title: p.title,
    description: p.excerpt,
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const all = await getNews();
  const others = all.filter((p) => p._id !== post._id).slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow="Dispatch"
        title={post.title}
        subtitle={post.excerpt}
        backHref="/news"
        backLabel="All dispatches"
      />

      <article className="container-narrow py-12">
        <div className="flex items-center justify-between border-b border-border/60 pb-6 text-sm text-muted">
          <div className="flex items-center gap-3">
            {post.author?.name && (
              <span className="font-display font-semibold text-foreground">
                {post.author.name}
              </span>
            )}
            {post.author?.role && (
              <span className="font-mono text-xs uppercase tracking-widest">
                {post.author.role}
              </span>
            )}
          </div>
          <time className="font-mono text-xs uppercase tracking-widest">
            {formatEventDate(post.publishedAt)}
          </time>
        </div>

        {post.body ? (
          <div className="prose prose-invert prose-lg mt-10 max-w-none prose-headings:font-display prose-a:text-proton-300">
            <PortableText value={post.body} />
          </div>
        ) : (
          <div className="prose prose-invert prose-lg mt-10 max-w-none">
            <p>
              This is a preview of the dispatch. The full article body will
              render from Sanity once content is published to the CMS.
            </p>
            <p>
              Until then, imagine Miguel&rsquo;s garage at 2 AM, blowtorch in one
              hand, patience in the other, gluing the last bit of foam onto a
              freshly-painted proton pack. You&rsquo;ll get the picture.
            </p>
          </div>
        )}

        {!!post.tags?.length && (
          <div className="mt-10 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        )}

        <div className="mt-14 flex items-center justify-between border-t border-border/60 pt-6">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground"
          >
            <ArrowLeft size={14} /> All dispatches
          </Link>
        </div>
      </article>

      {others.length > 0 && (
        <section className="container-prose py-16">
          <h2 className="mb-6 font-display text-2xl font-bold md:text-3xl">
            More dispatches
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {others.map((p) => (
              <Link
                key={p._id}
                href={`/news/${p.slug.current}`}
                className="card group flex flex-col overflow-hidden p-6 transition-all hover:-translate-y-1 hover:border-proton-500/40"
              >
                <time className="font-mono text-xs uppercase tracking-widest text-muted">
                  {formatEventDate(p.publishedAt)}
                </time>
                <h3 className="mt-2 font-display text-lg font-bold group-hover:text-proton-300">
                  {p.title}
                </h3>
                {p.excerpt && (
                  <p className="mt-2 text-sm text-muted line-clamp-3">
                    {p.excerpt}
                  </p>
                )}
                <span className="mt-auto inline-flex items-center gap-1 pt-5 font-mono text-xs uppercase tracking-widest text-muted group-hover:text-proton-300">
                  Read <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
