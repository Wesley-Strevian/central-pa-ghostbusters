import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'startsAt',
      type: 'datetime',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'endsAt', type: 'datetime' }),
    defineField({ name: 'location', type: 'string', description: 'Venue name (e.g., "Gettysburg Battlefield")' }),
    defineField({ name: 'address', type: 'string' }),
    defineField({ name: 'city', type: 'string' }),
    defineField({ name: 'state', type: 'string', initialValue: 'PA' }),
    defineField({ name: 'cover', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'summary', type: 'text', rows: 3 }),
    defineField({ name: 'description', type: 'array', of: [{ type: 'block' }] }),
    defineField({
      name: 'category',
      type: 'string',
      options: {
        list: [
          { title: 'Parade', value: 'parade' },
          { title: 'Charity Fundraiser', value: 'charity' },
          { title: 'Convention', value: 'convention' },
          { title: 'Public Appearance', value: 'appearance' },
          { title: 'Community Event', value: 'community' },
          { title: 'Other', value: 'other' },
        ],
      },
    }),
    defineField({ name: 'costToAttend', type: 'string', description: 'e.g., "Free", "$5 suggested donation"' }),
    defineField({ name: 'rsvpUrl', type: 'url' }),
    defineField({
      name: 'status',
      type: 'string',
      options: {
        list: [
          { title: 'Confirmed', value: 'confirmed' },
          { title: 'Tentative', value: 'tentative' },
          { title: 'Cancelled', value: 'cancelled' },
          { title: 'Completed', value: 'completed' },
        ],
      },
      initialValue: 'confirmed',
    }),
    defineField({ name: 'tags', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } }),
    defineField({
      name: 'photoGallery',
      title: 'Photo Gallery (for past events)',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    }),
    defineField({
      name: 'recap',
      title: 'Event Recap',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'relatedEvents',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'event' }] }],
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'startsAt', media: 'cover' },
    prepare: ({ title, subtitle, media }) => ({
      title,
      subtitle: subtitle ? new Date(subtitle).toLocaleString() : 'No date',
      media,
    }),
  },
  orderings: [
    {
      title: 'Event date, newest',
      name: 'startsAtDesc',
      by: [{ field: 'startsAt', direction: 'desc' }],
    },
    {
      title: 'Event date, oldest',
      name: 'startsAtAsc',
      by: [{ field: 'startsAt', direction: 'asc' }],
    },
  ],
});
