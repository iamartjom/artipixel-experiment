import { defineField, defineType } from 'sanity'
import { RocketIcon } from '@sanity/icons'

export default defineType({
  name: 'heroSection',
  title: 'Hero Section',
  type: 'document',
  icon: RocketIcon,
  fields: [
    defineField({
      name: 'heroProjects',
      title: 'Hero Section Projects',
      description: 'Select up to 3 projects to display in the hero section stack',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'project' }] }],
      validation: (Rule) => Rule.max(3),
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Hero Section Highlights',
        subtitle: 'The 3 projects displayed in the main hero stack',
      }
    },
  },
})
