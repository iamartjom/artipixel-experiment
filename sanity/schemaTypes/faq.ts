import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  fields: [
    defineField({
      name: 'question',
      title: 'Question (RU)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'questionDe',
      title: 'Question (DE)',
      type: 'string',
    }),
    defineField({
      name: 'answer',
      title: 'Answer (RU)',
      type: 'text',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'answerDe',
      title: 'Answer (DE)',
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
