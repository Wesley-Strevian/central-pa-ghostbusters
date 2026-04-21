import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  fields: [
    defineField({ name: 'question', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'answer',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'category',
      type: 'string',
      options: {
        list: ['Booking', 'Events', 'About', 'Donations', 'Costumes & Props'],
      },
    }),
    defineField({ name: 'order', type: 'number', initialValue: 100 }),
  ],
  preview: { select: { title: 'question', subtitle: 'category' } },
});
