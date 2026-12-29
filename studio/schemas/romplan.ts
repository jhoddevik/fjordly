import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'romplan',
  title: 'Romplan',
  type: 'document',
  description:
    'Utkast frå juni 2022. Sengetal her skal ikkje visast på sida før Fjordly stadfestar at planen gjeld. Sida viser [TAL SENGER].',
  fields: [
    defineField({
      name: 'kjelde',
      title: 'Kjelde',
      type: 'string',
      initialValue: 'Romplan Fjordly Ungdomssenter, oppdatert juni 2022',
    }),
    defineField({
      name: 'stadfesta',
      title: 'Tala er stadfesta',
      type: 'boolean',
      initialValue: false,
      description: 'Lat stå av til Fjordly seier at tala gjeld. Sida viser då framleis [TAL SENGER] til dette er på.',
    }),
    defineField({
      name: 'samlaSengerUtkast',
      title: 'Samla sengetal i 2022-planen',
      type: 'string',
      description: 'Berre til intern justering. Ikkje vis på sida før tala er stadfesta.',
    }),
    defineField({name: 'merknad', title: 'Merknad frå planen', type: 'text', rows: 4}),
    defineField({name: 'hytter', title: 'Hytter', type: 'array', of: [{type: 'hytteIPlan'}]}),
  ],
  preview: {
    prepare() {
      return {title: 'Romplan', subtitle: 'Utkast, ikkje publisert på sida'}
    },
  },
})
