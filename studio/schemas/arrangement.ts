import {defineField, defineType} from 'sanity'

const ACTA_TYPES = [{title: 'Leir', value: 'leir'}]
const FJORDLY_TYPES = [
  {title: 'Fjordlydag', value: 'fjordlydag'},
  {title: 'Basar', value: 'basar'},
  {title: 'Anna', value: 'anna'},
]

export default defineType({
  name: 'arrangement',
  title: 'Arrangement',
  type: 'document',
  fieldsets: [
    {name: 'datoar', title: 'Datoar', options: {columns: 2}},
    {name: 'kven', title: 'Kven', options: {columns: 2}},
  ],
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
      name: 'arrangor',
      title: 'Arrangør',
      type: 'string',
      options: {
        list: [
          {title: 'Fjordly', value: 'fjordly'},
          {title: 'Acta', value: 'acta'},
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
      description: 'Fjordly og Acta publiserer kvar sine arrangementstypar.',
    }),
    defineField({
      name: 'arrangementType',
      title: 'Type',
      type: 'string',
      options: {
        list: [...ACTA_TYPES, ...FJORDLY_TYPES],
      },
      validation: (Rule) =>
        Rule.required().custom((value, context) => {
          const arrangor = (context.parent as {arrangor?: string})?.arrangor
          if (arrangor === 'acta' && value && value !== 'leir') {
            return 'Acta-typen i første versjon er leir.'
          }
          if (arrangor === 'fjordly' && value === 'leir') {
            return 'Leir er Acta sin type. Vel ein Fjordly-type.'
          }
          return true
        }),
    }),
    defineField({
      name: 'startDate',
      title: 'Start',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
      fieldset: 'datoar',
    }),
    defineField({
      name: 'endDate',
      title: 'Slutt',
      type: 'datetime',
      fieldset: 'datoar',
    }),
    defineField({
      name: 'registrationDeadline',
      title: 'Påmeldingsfrist',
      type: 'datetime',
      fieldset: 'datoar',
    }),
    defineField({
      name: 'ageFrom',
      title: 'Alder frå',
      type: 'number',
      fieldset: 'kven',
    }),
    defineField({
      name: 'ageTo',
      title: 'Alder til',
      type: 'number',
      fieldset: 'kven',
    }),
    defineField({
      name: 'gradeFrom',
      title: 'Klasse frå',
      type: 'number',
      fieldset: 'kven',
    }),
    defineField({
      name: 'gradeTo',
      title: 'Klasse til',
      type: 'number',
      fieldset: 'kven',
    }),
    defineField({
      name: 'guardianRequired',
      title: 'Krev vaksen',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'guardianMinAge',
      title: 'Vaksen må vere over',
      type: 'number',
      hidden: ({parent}) => !parent?.guardianRequired,
    }),
    defineField({
      name: 'priceInfo',
      title: 'Prisinfo',
      type: 'text',
      rows: 3,
      description: 'Tekst slik arrangøren oppgir prisen. Fleire prisval høyrer til pameldinger.no.',
    }),
    defineField({
      name: 'firstTimeFree',
      title: 'Første gong gratis',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'leaderPhone',
      title: 'Leiartelefon',
      type: 'string',
      description: 'Telefon per leir. Ikkje legg inn nummer før dei er stadfesta.',
    }),
    defineField({
      name: 'externalRegistrationUrl',
      title: 'Lenkje til pameldinger.no',
      type: 'url',
      description: 'Påkravd for Acta-leir. Første versjon har ikkje påmelding på Fjordly-sida.',
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const arrangor = (context.parent as {arrangor?: string})?.arrangor
          if (arrangor === 'acta' && !value) {
            return 'Acta-leir må ha lenkje til pameldinger.no'
          }
          return true
        }),
    }),
    defineField({
      name: 'paymentInfo',
      title: 'Betaling',
      type: 'text',
      rows: 2,
      initialValue: 'Betaling skjer hos Acta, slik leiren seier. Fjordly tek ikkje imot betaling.',
    }),
    defineField({
      name: 'image',
      title: 'Bilete',
      type: 'image',
      options: {hotspot: true},
      fields: [{name: 'alt', title: 'Alternativ tekst', type: 'string'}],
      description: 'Berre godkjende bilete. Ingen nye leirbilete av barn utan samtykke.',
    }),
    defineField({
      name: 'description',
      title: 'Om arrangementet',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'practicalInfo',
      title: 'Praktisk for denne leiren',
      type: 'array',
      of: [{type: 'block'}],
      description: 'Pakkeliste og anna som gjeld denne leiren. Innsjekk, henting og felles telefon ligg på sida Praktisk.',
    }),
    defineField({
      name: 'featuredOnFrontPage',
      title: 'Vis på forsida',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      arrangor: 'arrangor',
      startDate: 'startDate',
      media: 'image',
    },
    prepare({title, arrangor, startDate, media}) {
      const who = arrangor === 'acta' ? 'Acta' : arrangor === 'fjordly' ? 'Fjordly' : ''
      const when = startDate ? new Date(startDate).toLocaleDateString('nn-NO') : ''
      return {title, subtitle: [who, when].filter(Boolean).join(' · '), media}
    },
  },
  orderings: [
    {title: 'Startdato, eldste først', name: 'startAsc', by: [{field: 'startDate', direction: 'asc'}]},
  ],
})
