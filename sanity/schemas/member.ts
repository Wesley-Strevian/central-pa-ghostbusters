import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'member',
  title: 'Team Member',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'name' },
    }),
    defineField({ name: 'role', type: 'string', description: 'e.g., Commanding Officer, Technician, Medic' }),
    defineField({ name: 'callSign', type: 'string', description: 'Field call sign' }),
    defineField({ name: 'joinedYear', type: 'number' }),
    defineField({ name: 'bio', type: 'text', rows: 4 }),
    defineField({ name: 'portrait', type: 'image', options: { hotspot: true } }),
    defineField({
      name: 'gear',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
      description: 'Gear carried (Proton Pack, PKE Meter, Ghost Trap, etc.)',
    }),
    defineField({ name: 'favoriteGhost', type: 'string' }),
    defineField({
      name: 'socials',
      type: 'object',
      fields: [
        { name: 'instagram', type: 'url' },
        { name: 'twitter', type: 'url' },
        { name: 'tiktok', type: 'url' },
        { name: 'email', type: 'string' },
      ],
    }),
    defineField({ name: 'isFounder', type: 'boolean', initialValue: false }),
    defineField({ name: 'isActive', type: 'boolean', initialValue: true }),
    defineField({ name: 'order', type: 'number', initialValue: 100 }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'role', media: 'portrait' },
  },
  orderings: [
    {
      title: 'Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
});
