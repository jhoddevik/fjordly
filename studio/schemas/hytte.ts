import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'hytte',
  title: 'Hytte',
  type: 'document',
  fields: [
    defineField({name: 'namn', title: 'Namn', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'tekst', title: 'Tekst', type: 'text', rows: 3}),
    defineField({
      name: 'senger',
      title: 'Sengetal',
      type: 'string',
      initialValue: '[TAL SENGER]',
      description: 'La stå [TAL SENGER] til talet er stadfesta. Ikkje finn på tal. Romplanen frå 2022 ligg som eige utkast.',
    }),
  ],
})
