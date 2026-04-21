import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  fields: [
    defineField({
      name: 'hero',
      type: 'object',
      fields: [
        { name: 'eyebrow', type: 'string', initialValue: 'Central Pennsylvania Division' },
        { name: 'title', type: 'string' },
        { name: 'subtitle', type: 'text', rows: 3 },
        {
          name: 'primaryCta',
          type: 'object',
          fields: [
            { name: 'label', type: 'string' },
            { name: 'href', type: 'string' },
          ],
        },
        {
          name: 'secondaryCta',
          type: 'object',
          fields: [
            { name: 'label', type: 'string' },
            { name: 'href', type: 'string' },
          ],
        },
        { name: 'backgroundImage', type: 'image', options: { hotspot: true } },
        {
          name: 'alertTicker',
          type: 'array',
          of: [{ type: 'string' }],
          description: 'Short urgent messages rotated in the alert ticker.',
        },
      ],
    }),
    defineField({
      name: 'mission',
      type: 'object',
      fields: [
        { name: 'title', type: 'string' },
        { name: 'body', type: 'array', of: [{ type: 'block' }] },
      ],
    }),
    defineField({
      name: 'featuredGalleryImages',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    }),
    defineField({
      name: 'testimonials',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'quote', type: 'text' },
            { name: 'author', type: 'string' },
            { name: 'role', type: 'string' },
            { name: 'organization', type: 'string' },
          ],
        },
      ],
    }),
    defineField({
      name: 'spotlight',
      type: 'object',
      fields: [
        { name: 'eyebrow', type: 'string' },
        { name: 'title', type: 'string' },
        { name: 'body', type: 'array', of: [{ type: 'block' }] },
        { name: 'image', type: 'image' },
        {
          name: 'link',
          type: 'object',
          fields: [
            { name: 'label', type: 'string' },
            { name: 'href', type: 'string' },
          ],
        },
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Home Page' }) },
});
