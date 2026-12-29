import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'navigasjon',
  title: 'Navigasjon',
  type: 'document',
  fields: [
    defineField({
      name: 'hovudmeny',
      title: 'Hovudmeny',
      type: 'array',
      of: [{type: 'navigasjonLenkje'}],
    }),
    defineField({
      name: 'botnlenkjer',
      title: 'Botnlenkjer',
      type: 'array',
      of: [{type: 'navigasjonLenkje'}],
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Navigasjon'}
    },
  },
})
