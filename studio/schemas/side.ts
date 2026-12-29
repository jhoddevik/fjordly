import {defineField, defineType} from 'sanity'
import {seksjonTypar} from './seksjonar'

export default defineType({
  name: 'side',
  title: 'Side',
  type: 'document',
  fields: [
    defineField({name: 'tittel', title: 'Tittel', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({
      name: 'slug',
      title: 'Adresse',
      type: 'slug',
      description: 'Bruk framside for /. Andre sider får adressa /adresse.',
      options: {source: 'tittel'},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'seksjoner',
      title: 'Seksjonar',
      type: 'array',
      of: seksjonTypar,
      description: 'Legg til, fjern og flytt kjende seksjonstypar. Nye typar kjem i koden først.',
    }),
  ],
  preview: {
    select: {title: 'tittel', slug: 'slug.current'},
    prepare({title, slug}) {
      return {title, subtitle: slug === 'framside' ? '/' : `/${slug || ''}`}
    },
  },
})
