import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'stilling',
  title: 'Ledig stilling',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Tittel',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'published',
      title: 'Vis på nettstaden',
      type: 'boolean',
      initialValue: false,
      description: 'Sida og menypunktet visest berre når dette er slått på.',
    }),
    defineField({
      name: 'ingress',
      title: 'Ingress',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'content',
      title: 'Utlysing',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'applyUrl',
      title: 'Søk-lenkje',
      type: 'url',
    }),
    defineField({
      name: 'applyEmail',
      title: 'Søk på e-post',
      type: 'string',
    }),
  ],
  preview: {
    select: {title: 'title', published: 'published'},
    prepare({title, published}) {
      return {title: title || 'Utan tittel', subtitle: published ? 'Synleg' : 'Skjult'}
    },
  },
})
