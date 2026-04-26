import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'project',
  title: 'Project',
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
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category (RU)',
      type: 'string',
      options: {
        list: [
          "Здоровье и медицина",
          "Ремесло и строительство",
          "Недвижимость",
          "Красота и эстетика",
          "Мероприятия",
          "Прочее"
        ],
      },
    }),
    defineField({
      name: 'categoryDe',
      title: 'Category (DE)',
      type: 'string',
      options: {
        list: [
          "Gesundheit & Medizin",
          "Handwerk & Bau",
          "Immobilien",
          "Schönheit & Ästhetik",
          "Events",
          "Sonstiges"
        ],
      },
    }),
    defineField({
      name: 'type',
      title: 'Type (RU)',
      type: 'string',
      options: {
        list: [
          { title: 'Концепт', value: 'Концепт' },
          { title: 'Проект', value: 'Проект' },
        ],
      },
    }),
    defineField({
      name: 'typeDe',
      title: 'Type (DE)',
      type: 'string',
      options: {
        list: [
          { title: 'Konzept', value: 'Konzept' },
          { title: 'Projekt', value: 'Projekt' },
        ],
      },
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'liveUrl',
      title: 'Live URL',
      type: 'url',
    }),
    defineField({
      name: 'description',
      title: 'Description (RU)',
      type: 'text',
    }),
    defineField({
      name: 'descriptionDe',
      title: 'Description (DE)',
      type: 'text',
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'order',
      title: 'Order',
      type: 'number',
      initialValue: 0,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'coverImage',
      subtitle: 'category',
    },
  },
})
