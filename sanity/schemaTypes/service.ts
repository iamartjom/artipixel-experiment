import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title (RU)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'titleDe',
      title: 'Title (DE)',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Description (RU)',
      type: 'text',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'descriptionDe',
      title: 'Description (DE)',
      type: 'text',
    }),
    defineField({
      name: 'includes',
      title: 'Includes (RU)',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'includesDe',
      title: 'Includes (DE)',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'time',
      title: 'Timeframe (RU)',
      type: 'string',
      placeholder: 'например, 2–4 недели',
    }),
    defineField({
      name: 'timeDe',
      title: 'Timeframe (DE)',
      type: 'string',
      placeholder: 'z.B. 2–4 Wochen',
    }),
    defineField({
      name: 'order',
      title: 'Order',
      type: 'number',
      initialValue: 0,
    }),
  ],
})
