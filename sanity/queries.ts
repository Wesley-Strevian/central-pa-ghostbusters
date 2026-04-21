import { groq } from 'next-sanity';

export const siteSettingsQuery = groq`*[_type == "siteSettings"][0]{
  title,
  tagline,
  description,
  contactEmail,
  contactPhone,
  bookingEmail,
  bookingFormUrl,
  social,
  location,
  logo,
  heroImage,
  stats,
  charities[]->{
    _id, name, url, logo, description
  }
}`;

export const homePageQuery = groq`*[_type == "homePage"][0]{
  hero{
    eyebrow,
    title,
    subtitle,
    primaryCta,
    secondaryCta,
    backgroundImage,
    alertTicker
  },
  mission{ title, body },
  featuredGalleryImages,
  testimonials[]{
    quote, author, role, organization
  },
  spotlight{
    eyebrow, title, body, image, link
  }
}`;

export const upcomingEventsQuery = groq`*[_type == "event" && dateTime(startsAt) >= dateTime(now())] | order(startsAt asc){
  _id, title, slug, startsAt, endsAt, location, address, city, state,
  cover, summary, category, costToAttend, rsvpUrl, status, tags
}`;

export const pastEventsQuery = groq`*[_type == "event" && dateTime(startsAt) < dateTime(now())] | order(startsAt desc){
  _id, title, slug, startsAt, location, city, state, cover, summary, category, photoGallery, recap, tags
}`;

export const eventBySlugQuery = groq`*[_type == "event" && slug.current == $slug][0]{
  ...,
  photoGallery[]{..., asset->},
  relatedEvents[]->{ _id, title, slug, startsAt, cover, city, state }
}`;

export const teamQuery = groq`*[_type == "member"] | order(order asc){
  _id, name, slug, role, callSign, joinedYear, bio, portrait, gear, favoriteGhost, socials, isFounder, isActive
}`;

export const memberBySlugQuery = groq`*[_type == "member" && slug.current == $slug][0]`;

export const galleryQuery = groq`*[_type == "galleryImage"] | order(order asc, _createdAt desc){
  _id, title, image, caption, event->{ _id, title, slug }, tags
}`;

export const newsQuery = groq`*[_type == "post"] | order(publishedAt desc){
  _id, title, slug, excerpt, cover, publishedAt, author->{ name, portrait }, tags
}`;

export const postBySlugQuery = groq`*[_type == "post" && slug.current == $slug][0]{
  ...,
  author->{name, portrait, role},
  body,
  related[]->{ _id, title, slug, cover, publishedAt }
}`;

export const faqQuery = groq`*[_type == "faq"] | order(order asc){
  _id, question, answer, category
}`;

export const charitiesQuery = groq`*[_type == "charity"] | order(order asc){
  _id, name, url, logo, description, totalRaised
}`;

export const pageBySlugQuery = groq`*[_type == "page" && slug.current == $slug][0]`;
