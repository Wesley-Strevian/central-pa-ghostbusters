import type { PortableTextBlock } from '@portabletext/react';

export interface SanityImage {
  _type: 'image';
  asset: {
    _ref: string;
    _type: 'reference';
  };
  alt?: string;
  caption?: string;
  hotspot?: { x: number; y: number };
}

export interface Slug {
  _type: 'slug';
  current: string;
}

export interface Social {
  facebook?: string;
  instagram?: string;
  twitter?: string;
  tiktok?: string;
  youtube?: string;
  email?: string;
}

export interface SiteSettings {
  title: string;
  tagline: string;
  description: string;
  contactEmail: string;
  contactPhone?: string;
  bookingEmail?: string;
  bookingFormUrl?: string;
  social: Social;
  location: string;
  logo?: SanityImage;
  heroImage?: SanityImage;
  stats?: {
    label: string;
    value: string;
  }[];
  charities?: Charity[];
}

export interface HomePage {
  hero: {
    eyebrow?: string;
    title: string;
    subtitle?: string;
    primaryCta?: { label: string; href: string };
    secondaryCta?: { label: string; href: string };
    backgroundImage?: SanityImage;
    alertTicker?: string[];
  };
  mission?: {
    title: string;
    body: PortableTextBlock[];
  };
  featuredGalleryImages?: SanityImage[];
  testimonials?: {
    quote: string;
    author: string;
    role?: string;
    organization?: string;
  }[];
  spotlight?: {
    eyebrow: string;
    title: string;
    body: PortableTextBlock[];
    image: SanityImage;
    link: { label: string; href: string };
  };
}

export type EventCategory =
  | 'parade'
  | 'charity'
  | 'convention'
  | 'appearance'
  | 'community'
  | 'other';

export type EventStatus = 'confirmed' | 'tentative' | 'cancelled' | 'completed';

export interface Event {
  _id: string;
  title: string;
  slug: Slug;
  startsAt: string;
  endsAt?: string;
  location: string;
  address?: string;
  city?: string;
  state?: string;
  cover?: SanityImage;
  summary?: string;
  description?: PortableTextBlock[];
  category?: EventCategory;
  costToAttend?: string;
  rsvpUrl?: string;
  status?: EventStatus;
  tags?: string[];
  photoGallery?: SanityImage[];
  recap?: PortableTextBlock[];
  relatedEvents?: Event[];
}

export interface Member {
  _id: string;
  name: string;
  slug: Slug;
  role: string;
  callSign?: string;
  joinedYear?: number;
  bio?: string;
  portrait?: SanityImage;
  gear?: string[];
  favoriteGhost?: string;
  socials?: Social;
  isFounder?: boolean;
  isActive?: boolean;
}

export interface GalleryImage {
  _id: string;
  title?: string;
  image: SanityImage;
  caption?: string;
  tags?: string[];
  event?: { _id: string; title: string; slug: Slug };
}

export interface Post {
  _id: string;
  title: string;
  slug: Slug;
  excerpt?: string;
  cover?: SanityImage;
  publishedAt: string;
  body?: PortableTextBlock[];
  author?: { name: string; portrait?: SanityImage; role?: string };
  tags?: string[];
  related?: Post[];
}

export interface FAQ {
  _id: string;
  question: string;
  answer: PortableTextBlock[];
  category?: string;
}

export interface Charity {
  _id: string;
  name: string;
  url?: string;
  logo?: SanityImage;
  description?: string;
  totalRaised?: number;
}

export interface Page {
  _id: string;
  title: string;
  slug: Slug;
  body?: PortableTextBlock[];
  seo?: {
    title?: string;
    description?: string;
    image?: SanityImage;
  };
}
