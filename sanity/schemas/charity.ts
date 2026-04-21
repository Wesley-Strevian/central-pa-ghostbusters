import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'charity',
  title: 'Charity Partner',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'url', type: 'url' }),
    defineField({ name: 'logo', type: 'image' }),
    defineField({ name: 'description', type: 'text', rows: 3 }),
    defineField({
      name: 'totalRaised',
      type: 'number',
      description: 'Total raised for this charity, USD',
    }),
    defineField({ name: 'order', type: 'number', initialValue: 100 }),
  ],
  preview: { select: { title: 'name', media: 'logo' } },
});
