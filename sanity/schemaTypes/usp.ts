import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'usp',
  title: 'USP (Why Us)',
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
      name: 'order',
      title: 'Order',
      type: 'number',
      initialValue: 0,
    }),
  ],
})
