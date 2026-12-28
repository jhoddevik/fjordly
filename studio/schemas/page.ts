import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'page',
  title: 'Side',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Tittel',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Adresse',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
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
      title: 'Innhald',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'imageCarousel',
      title: 'Biletkarusell',
      type: 'imageCarousel',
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
    select: {title: 'title', slug: 'slug.current', media: 'image'},
    prepare({title, slug, media}) {
      return {title: title || 'Utan tittel', subtitle: slug ? `/${slug}` : '', media}
    },
  },
})
