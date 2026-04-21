import type { MetadataRoute } from 'next';
import { getUpcomingEvents, getPastEvents, getNews } from '@/lib/data';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://centralpaghostbusters.com';
  const [upcoming, past, news] = await Promise.all([
    getUpcomingEvents(),
    getPastEvents(),
    getNews(),
  ]);

  const staticRoutes = [
    '',
    '/events',
    '/past-events',
    '/team',
    '/gallery',
    '/news',
    '/about',
    '/book',
    '/donate',
    '/contact',
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1 : 0.8,
  }));

  const dynamicRoutes = [
    ...[...upcoming, ...past].map((e) => ({
      url: `${base}/events/${e.slug.current}`,
      lastModified: new Date(e.startsAt),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...news.map((p) => ({
      url: `${base}/news/${p.slug.current}`,
      lastModified: new Date(p.publishedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    })),
  ];

  return [...staticRoutes, ...dynamicRoutes];
}
