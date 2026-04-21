import { client } from '@/sanity/client';
import {
  siteSettingsQuery,
  homePageQuery,
  upcomingEventsQuery,
  pastEventsQuery,
  eventBySlugQuery,
  teamQuery,
  galleryQuery,
  newsQuery,
  postBySlugQuery,
  faqQuery,
  charitiesQuery,
} from '@/sanity/queries';
import type {
  SiteSettings,
  HomePage,
  Event,
  Member,
  GalleryImage,
  Post,
  FAQ,
  Charity,
} from '@/sanity/types';
import {
  mockSiteSettings,
  mockHomePage,
  mockUpcomingEvents,
  mockPastEvents,
  mockTeam,
  mockGallery,
  mockPosts,
  mockFaqs,
  mockCharities,
} from './mock-data';

// Helper — gracefully fall back to mock data if Sanity isn't configured
// or returns nothing. This keeps the site usable out-of-the-box for demo.
async function safeFetch<T>(query: string, params: Record<string, unknown>, fallback: T): Promise<T> {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) return fallback;
  try {
    const data = await client.fetch<T>(query, params);
    if (data === null || (Array.isArray(data) && data.length === 0)) return fallback;
    return data;
  } catch (err) {
    console.warn('[sanity] fetch failed, using mock data', err);
    return fallback;
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  return safeFetch(siteSettingsQuery, {}, mockSiteSettings);
}

export async function getHomePage(): Promise<HomePage> {
  return safeFetch(homePageQuery, {}, mockHomePage);
}

export async function getUpcomingEvents(): Promise<Event[]> {
  return safeFetch(upcomingEventsQuery, {}, mockUpcomingEvents);
}

export async function getPastEvents(): Promise<Event[]> {
  return safeFetch(pastEventsQuery, {}, mockPastEvents);
}

export async function getEventBySlug(slug: string): Promise<Event | null> {
  const allEvents = [...mockUpcomingEvents, ...mockPastEvents];
  const fallback = allEvents.find((e) => e.slug.current === slug) ?? null;
  return safeFetch(eventBySlugQuery, { slug }, fallback);
}

export async function getTeam(): Promise<Member[]> {
  return safeFetch(teamQuery, {}, mockTeam);
}

export async function getGallery(): Promise<GalleryImage[]> {
  return safeFetch(galleryQuery, {}, mockGallery);
}

export async function getNews(): Promise<Post[]> {
  return safeFetch(newsQuery, {}, mockPosts);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const fallback = mockPosts.find((p) => p.slug.current === slug) ?? null;
  return safeFetch(postBySlugQuery, { slug }, fallback);
}

export async function getFaqs(): Promise<FAQ[]> {
  return safeFetch(faqQuery, {}, mockFaqs);
}

export async function getCharities(): Promise<Charity[]> {
  return safeFetch(charitiesQuery, {}, mockCharities);
}
