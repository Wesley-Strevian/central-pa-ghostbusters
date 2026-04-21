import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      initialValue: 'Central PA Ghostbusters',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'tagline',
      type: 'string',
      initialValue: 'Who you gonna call? A Central PA classic since 2009.',
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 3,
    }),
    defineField({ name: 'contactEmail', type: 'string' }),
    defineField({ name: 'contactPhone', type: 'string' }),
    defineField({ name: 'bookingEmail', type: 'string' }),
    defineField({ name: 'bookingFormUrl', type: 'url' }),
    defineField({ name: 'location', type: 'string', initialValue: 'Harrisburg, PA' }),
    defineField({
      name: 'social',
      type: 'object',
      fields: [
        { name: 'facebook', type: 'url' },
        { name: 'instagram', type: 'url' },
        { name: 'twitter', type: 'url' },
        { name: 'tiktok', type: 'url' },
        { name: 'youtube', type: 'url' },
        { name: 'email', type: 'string' },
      ],
    }),
    defineField({
      name: 'logo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'heroImage',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'stats',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', type: 'string' },
            { name: 'value', type: 'string' },
          ],
          preview: { select: { title: 'value', subtitle: 'label' } },
        },
      ],
    }),
    defineField({
      name: 'charities',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'charity' }] }],
    }),
  ],
  preview: {
    select: { title: 'title' },
    prepare: ({ title }) => ({ title: title || 'Site Settings' }),
  },
});
