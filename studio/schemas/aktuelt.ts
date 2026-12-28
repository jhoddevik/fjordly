import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'aktuelt',
  title: 'Aktuelt',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Tittel',
      type: 'string',
      validation: (Rule) => Rule.required().min(5).max(120),
    }),
    defineField({
      name: 'slug',
      title: 'Adresse',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'ingress',
      title: 'Ingress',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().min(20).max(300),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Publisert',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Hovudbilete',
      type: 'image',
      options: {hotspot: true},
      fields: [{name: 'alt', title: 'Alternativ tekst', type: 'string'}],
    }),
    defineField({
      name: 'content',
      title: 'Tekst',
      type: 'array',
      of: [{type: 'block'}],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {
    select: {title: 'title', publishedAt: 'publishedAt', media: 'image'},
    prepare({title, publishedAt, media}) {
      return {
        title: title || 'Utan tittel',
        subtitle: publishedAt ? new Date(publishedAt).toLocaleDateString('nn-NO') : '',
        media,
      }
    },
  },
  orderings: [
    {
      title: 'Publisert, nyaste først',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
  ],
})
