import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'processStep',
  title: 'Process Step',
  type: 'document',
  fields: [
    defineField({
      name: 'number',
      title: 'Step Number',
      type: 'string',
      placeholder: 'e.g., 01',
      validation: (Rule) => Rule.required(),
    }),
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
