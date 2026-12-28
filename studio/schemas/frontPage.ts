import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'frontPage',
  title: 'Forside',
  type: 'document',
  fields: [
    defineField({
      name: 'heroTitle',
      title: 'Overskrift',
      type: 'string',
      initialValue: 'Fjordly',
    }),
    defineField({
      name: 'heroTagline',
      title: 'Ingress',
      type: 'string',
      initialValue: 'Leirstad ved Nordfjorden',
    }),
    defineField({
      name: 'heroImage',
      title: 'Hovudbilete',
      type: 'image',
      options: {hotspot: true},
      fields: [{name: 'alt', title: 'Alternativ tekst', type: 'string'}],
      description: 'Berre bilete som Fjordly har godkjent. Ingen nye leirbilete av barn utan samtykke.',
    }),
    defineField({
      name: 'aboutTitle',
      title: 'Om staden — tittel',
      type: 'string',
    }),
    defineField({
      name: 'aboutText',
      title: 'Om staden — tekst',
      type: 'text',
      rows: 5,
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'object',
      fields: [
        {name: 'metaTitle', title: 'Metatittel', type: 'string'},
        {name: 'metaDescription', title: 'Metabeskriving', type: 'text'},
      ],
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Forside'}
    },
  },
})
