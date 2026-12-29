import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'opptattPeriode',
  title: 'Opptatt periode',
  type: 'document',
  description: 'Kalenderen viser ikkje alle bookingar. Kvar periode gjeld hovudhuset, hyttene eller begge.',
  fields: [
    defineField({name: 'fra', title: 'Frå', type: 'date', validation: (Rule) => Rule.required()}),
    defineField({name: 'til', title: 'Til', type: 'date', validation: (Rule) => Rule.required()}),
    defineField({
      name: 'gjeld',
      title: 'Gjeld',
      type: 'string',
      options: {
        list: [
          {title: 'Hovudhuset', value: 'hovudhus'},
          {title: 'Hyttene', value: 'hytter'},
          {title: 'Begge', value: 'begge'},
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({name: 'merknad', title: 'Merknad', type: 'string'}),
  ],
  preview: {
    select: {fra: 'fra', til: 'til', gjeld: 'gjeld', merknad: 'merknad'},
    prepare({fra, til, gjeld, merknad}) {
      return {title: merknad || 'Opptatt periode', subtitle: [fra, til, gjeld].filter(Boolean).join(' · ')}
    },
  },
})
