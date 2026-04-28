import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'aboutTitle',
      title: 'About Title (RU)',
      type: 'string',
    }),
    defineField({
      name: 'aboutTitleDe',
      title: 'About Title (DE)',
      type: 'string',
    }),
    defineField({
      name: 'aboutBio',
      title: 'About Bio (RU)',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'aboutBioDe',
      title: 'About Bio (DE)',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'skills',
      title: 'Skills (RU)',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'skillsDe',
      title: 'Skills (DE)',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'profileImage',
      title: 'Profile Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'location',
      title: 'Location (RU)',
      type: 'string',
    }),
    defineField({
      name: 'locationDe',
      title: 'Location (DE)',
      type: 'string',
    }),
    defineField({
      name: 'ctaTitle',
      title: 'CTA Title (RU)',
      type: 'string',
    }),
    defineField({
      name: 'ctaTitleDe',
      title: 'CTA Title (DE)',
      type: 'string',
    }),
    defineField({
      name: 'ctaSubtitle',
      title: 'CTA Subtitle (RU)',
      type: 'text',
    }),
    defineField({
      name: 'ctaSubtitleDe',
      title: 'CTA Subtitle (DE)',
      type: 'text',
    }),
  ],
})
