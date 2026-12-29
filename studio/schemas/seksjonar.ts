import {defineArrayMember, defineField, defineType} from 'sanity'

const biletFelt = [
  defineField({name: 'bilete', title: 'Bilete', type: 'biletRef'}),
]

export const seksjonHero = defineType({
  name: 'seksjonHero',
  title: 'Hero',
  type: 'object',
  fields: [
    defineField({
      name: 'variant',
      title: 'Variant',
      type: 'string',
      options: {
        list: [
          {title: 'Framside', value: 'framside'},
          {title: 'Leir', value: 'leir'},
          {title: 'Overnatting', value: 'overnatting'},
        ],
        layout: 'radio',
      },
      initialValue: 'framside',
      validation: (Rule) => Rule.required(),
    }),
    defineField({name: 'tittel', title: 'Tittel', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'ingress', title: 'Ingress', type: 'text', rows: 3}),
    defineField({name: 'knappar', title: 'Knappar', type: 'array', of: [{type: 'lenkje'}]}),
    ...biletFelt,
  ],
  preview: {
    select: {title: 'tittel', variant: 'variant'},
    prepare({title, variant}) {
      return {title: title || 'Hero', subtitle: `Hero · ${variant || 'framside'}`}
    },
  },
})

export const seksjonVegar = defineType({
  name: 'seksjonVegar',
  title: 'Biletkort',
  type: 'object',
  fields: [
    defineField({name: 'tittel', title: 'Tittel', type: 'string'}),
    defineField({
      name: 'vegar',
      title: 'Kort',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'veg',
          fields: [
            defineField({name: 'tittel', title: 'Tittel', type: 'string'}),
            defineField({name: 'tekst', title: 'Tekst', type: 'text', rows: 3}),
            defineField({name: 'lenkje', title: 'Lenkje', type: 'lenkje'}),
            defineField({name: 'bilete', title: 'Bilete', type: 'biletRef'}),
            defineField({
              name: 'hjorne',
              title: 'Avrunda hjørne',
              type: 'string',
              options: {
                list: [
                  {title: 'Nedre høgre', value: 'hogre'},
                  {title: 'Ingen', value: 'rett'},
                  {title: 'Nedre venstre', value: 'venstre'},
                ],
              },
              initialValue: 'hogre',
            }),
          ],
          preview: {select: {title: 'tittel'}},
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'tittel'},
    prepare({title}) {
      return {title: title || 'Biletkort', subtitle: 'Biletkort'}
    },
  },
})

export const seksjonNeste = defineType({
  name: 'seksjonNeste',
  title: 'Arrangement (gammal)',
  type: 'object',
  deprecated: {
    reason: 'Bruk Arrangement. Denne typen blir berre vist på sider som allereie har han.',
  },
  fields: [
    defineField({name: 'tittel', title: 'Tittel', type: 'string', initialValue: 'Neste på Fjordly'}),
    defineField({name: 'knapp', title: 'Knapp', type: 'lenkje'}),
  ],
  preview: {
    select: {title: 'tittel'},
    prepare({title}) {
      return {title: title || 'Neste på Fjordly', subtitle: 'Arrangement'}
    },
  },
})

export const seksjonHolme = defineType({
  name: 'seksjonHolme',
  title: 'Bilete og tekst',
  type: 'object',
  fields: [
    defineField({name: 'tittel', title: 'Tittel', type: 'string'}),
    defineField({name: 'avsnitt', title: 'Avsnitt', type: 'array', of: [{type: 'text'}]}),
    ...biletFelt,
  ],
  preview: {
    select: {title: 'tittel'},
    prepare({title}) {
      return {title: title || 'Bilete og tekst', subtitle: 'Bilete og tekst'}
    },
  },
})

export const seksjonBand = defineType({
  name: 'seksjonBand',
  title: 'Fargeband',
  type: 'object',
  fields: [
    defineField({
      name: 'farge',
      title: 'Farge',
      type: 'string',
      options: {
        list: [
          {title: 'Oransje', value: 'oransje'},
          {title: 'Rosa', value: 'rosa'},
          {title: 'Kvit', value: 'kvit'},
        ],
        layout: 'radio',
      },
      initialValue: 'oransje',
    }),
    defineField({name: 'tittel', title: 'Tittel', type: 'string'}),
    defineField({name: 'tekst', title: 'Tekst', type: 'text', rows: 3}),
    defineField({name: 'knappar', title: 'Knappar', type: 'array', of: [{type: 'lenkje'}]}),
    defineField({
      name: 'symbol',
      title: 'Symbol',
      type: 'string',
      options: {
        list: [
          {title: 'Hjarte', value: 'hjarte'},
          {title: 'Folk', value: 'folk'},
          {title: 'Ingen', value: 'ingen'},
        ],
      },
      initialValue: 'hjarte',
    }),
  ],
  preview: {
    select: {title: 'tittel'},
    prepare({title}) {
      return {title: title || 'Fargeband', subtitle: 'Fargeband'}
    },
  },
})

export const seksjonLeirliste = defineType({
  name: 'seksjonLeirliste',
  title: 'Arrangement',
  type: 'object',
  fields: [
    defineField({name: 'tittel', title: 'Tittel', type: 'string', initialValue: 'Kommande arrangement'}),
    defineField({name: 'fotnote', title: 'Fotnote', type: 'text', rows: 3}),
    defineField({name: 'knapp', title: 'Knapp', type: 'lenkje'}),
  ],
  preview: {
    select: {title: 'tittel'},
    prepare({title}) {
      return {title: title || 'Arrangement', subtitle: 'Arrangement'}
    },
  },
})

export const seksjonTekstRad = defineType({
  name: 'seksjonTekstRad',
  title: 'Tittel og tekst',
  type: 'object',
  fields: [
    defineField({name: 'tittel', title: 'Tittel', type: 'string'}),
    defineField({name: 'tekst', title: 'Tekst', type: 'text', rows: 4}),
    defineField({
      name: 'knapp',
      title: 'Knapp',
      type: 'lenkje',
      description: 'Valfri. Lat feltet stå tomt når seksjonen berre skal ha tittel og tekst.',
    }),
  ],
  preview: {
    select: {title: 'tittel'},
    prepare({title}) {
      return {title: title || 'Tittel og tekst', subtitle: 'Tittel og tekst'}
    },
  },
})

export const seksjonHytter = defineType({
  name: 'seksjonHytter',
  title: 'Hytter',
  type: 'object',
  fields: [
    defineField({name: 'tittel', title: 'Tittel', type: 'string'}),
    defineField({name: 'tekst', title: 'Tekst', type: 'text', rows: 3}),
    defineField({name: 'lenkje', title: 'Lenkje', type: 'lenkje'}),
  ],
  preview: {
    select: {title: 'tittel'},
    prepare({title}) {
      return {title: title || 'Hytter', subtitle: 'Hytter'}
    },
  },
})

export const seksjonBilete = defineType({
  name: 'seksjonBilete',
  title: 'Bilete',
  type: 'object',
  fields: [
    ...biletFelt,
    defineField({
      name: 'variant',
      title: 'Variant',
      type: 'string',
      options: {
        list: [
          {title: 'Full breidde', value: 'full'},
          {title: 'Stovebilete', value: 'stove'},
        ],
      },
      initialValue: 'full',
    }),
  ],
  preview: {
    select: {alt: 'bilete.alt'},
    prepare({alt}) {
      return {title: alt || 'Bilete', subtitle: 'Bilete'}
    },
  },
})

export const seksjonMatval = defineType({
  name: 'seksjonMatval',
  title: 'Tekstkolonnar',
  type: 'object',
  fields: [
    defineField({name: 'tittel', title: 'Tittel', type: 'string'}),
    defineField({
      name: 'val',
      title: 'Val',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'matval',
          fields: [
            defineField({name: 'tittel', title: 'Tittel', type: 'string'}),
            defineField({name: 'tekst', title: 'Tekst', type: 'text', rows: 3}),
          ],
          preview: {select: {title: 'tittel'}},
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'tittel'},
    prepare({title}) {
      return {title: title || 'Tekstkolonnar', subtitle: 'Tekstkolonnar'}
    },
  },
})

export const seksjonVite = defineType({
  name: 'seksjonVite',
  title: 'Godt å vite',
  type: 'object',
  fields: [
    defineField({name: 'tittel', title: 'Tittel', type: 'string', initialValue: 'Godt å vite'}),
    defineField({
      name: 'rader',
      title: 'Rader',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'viterad',
          fields: [
            defineField({name: 'tittel', title: 'Tittel', type: 'string'}),
            defineField({name: 'tekst', title: 'Tekst', type: 'text', rows: 3}),
          ],
          preview: {select: {title: 'tittel'}},
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'tittel'},
    prepare({title}) {
      return {title: title || 'Godt å vite', subtitle: 'Godt å vite'}
    },
  },
})

export const seksjonSelskapTopp = defineType({
  name: 'seksjonSelskapTopp',
  title: 'Sidetopp',
  type: 'object',
  fields: [
    defineField({name: 'tittel', title: 'Tittel', type: 'string'}),
    defineField({name: 'tekst', title: 'Tekst', type: 'text', rows: 3}),
    defineField({name: 'knapp', title: 'Knapp', type: 'lenkje'}),
  ],
  preview: {
    select: {title: 'tittel'},
    prepare({title}) {
      return {title: title || 'Sidetopp', subtitle: 'Sidetopp'}
    },
  },
})

export const seksjonTodelt = defineType({
  name: 'seksjonTodelt',
  title: 'To kolonnar',
  type: 'object',
  fields: [
    defineField({
      name: 'delar',
      title: 'Delar',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'todeltDel',
          fields: [
            defineField({name: 'symbolSti', title: 'Symbolsti', type: 'string'}),
            defineField({name: 'tittel', title: 'Tittel', type: 'string'}),
            defineField({name: 'avsnitt', title: 'Avsnitt', type: 'array', of: [{type: 'text'}]}),
            defineField({name: 'lenkje', title: 'Lenkje', type: 'lenkje'}),
          ],
          preview: {select: {title: 'tittel'}},
        }),
      ],
      validation: (Rule) => Rule.max(2),
    }),
  ],
  preview: {
    prepare() {
      return {title: 'To kolonnar', subtitle: 'To kolonnar'}
    },
  },
})

export const seksjonKapasitet = defineType({
  name: 'seksjonKapasitet',
  title: 'Kapasitet',
  type: 'object',
  fields: [
    defineField({name: 'tittel', title: 'Tittel', type: 'string'}),
    defineField({name: 'tekst', title: 'Tekst', type: 'text', rows: 3}),
    defineField({
      name: 'rader',
      title: 'Rader',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'kapasitetRad',
          fields: [
            defineField({name: 'namn', title: 'Namn', type: 'string'}),
            defineField({name: 'tal', title: 'Tal', type: 'string'}),
            defineField({
              name: 'stolpe',
              title: 'Stolpebreidde',
              type: 'string',
              description: 'Til dømes 10, 32 eller 100. Ikkje finn på nye kapasitetstal.',
            }),
          ],
          preview: {select: {title: 'namn', subtitle: 'tal'}},
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'tittel'},
    prepare({title}) {
      return {title: title || 'Kapasitet', subtitle: 'Kapasitet'}
    },
  },
})

export const seksjonMatband = defineType({
  name: 'seksjonMatband',
  title: 'Tekst med bilete',
  type: 'object',
  fields: [
    defineField({name: 'tittel', title: 'Tittel', type: 'string'}),
    defineField({name: 'avsnitt', title: 'Avsnitt', type: 'array', of: [{type: 'text'}]}),
    ...biletFelt,
  ],
  preview: {
    select: {title: 'tittel'},
    prepare({title}) {
      return {title: title || 'Tekst med bilete', subtitle: 'Tekst med bilete'}
    },
  },
})

export const seksjonSteg = defineType({
  name: 'seksjonSteg',
  title: 'Steg',
  type: 'object',
  fields: [
    defineField({name: 'tittel', title: 'Tittel', type: 'string'}),
    defineField({
      name: 'steg',
      title: 'Steg',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'stegPunkt',
          fields: [
            defineField({name: 'tittel', title: 'Tittel', type: 'string'}),
            defineField({name: 'tekst', title: 'Tekst', type: 'text', rows: 2}),
          ],
          preview: {select: {title: 'tittel'}},
        }),
      ],
    }),
    defineField({name: 'knapp', title: 'Knapp', type: 'lenkje'}),
  ],
  preview: {
    select: {title: 'tittel'},
    prepare({title}) {
      return {title: title || 'Steg', subtitle: 'Steg'}
    },
  },
})

export const seksjonKalender = defineType({
  name: 'seksjonKalender',
  title: 'Kalender',
  type: 'object',
  fields: [
    defineField({name: 'tittel', title: 'Tittel', type: 'string', initialValue: 'Finn ein ledig dato'}),
    defineField({name: 'ingress', title: 'Ingress', type: 'text', rows: 2}),
    defineField({
      name: 'merknad',
      title: 'Merknad',
      type: 'text',
      rows: 2,
      initialValue:
        'Kalenderen viser ikkje alle bookingar. Berre kjende leirar og Fjordlydagen er merkte som opptekne i denne prototypen.',
    }),
  ],
  preview: {
    select: {title: 'tittel'},
    prepare({title}) {
      return {title: title || 'Kalender', subtitle: 'Kalender og prisoverslag'}
    },
  },
})

export const seksjonPrisliste = defineType({
  name: 'seksjonPrisliste',
  title: 'Prisliste',
  type: 'object',
  fields: [
    defineField({name: 'tittel', title: 'Tittel', type: 'string', initialValue: 'Prisar'}),
    defineField({name: 'tekst', title: 'Tekst', type: 'text', rows: 2}),
  ],
  preview: {
    select: {title: 'tittel'},
    prepare({title}) {
      return {title: title || 'Prisliste', subtitle: 'Prisliste'}
    },
  },
})

export const seksjonForespurnad = defineType({
  name: 'seksjonForespurnad',
  title: 'Førespurnadsskjema',
  type: 'object',
  fields: [
    defineField({name: 'tittel', title: 'Tittel', type: 'string', initialValue: 'Send førespurnad'}),
    defineField({name: 'ingress', title: 'Ingress', type: 'text', rows: 2}),
    defineField({
      name: 'regel',
      title: 'Fast regeltekst',
      type: 'text',
      rows: 2,
      initialValue: 'Fjordly stadfestar kvar førespurnad. Skjemaet lovar ikkje ledig plass og tek ikkje imot betaling.',
      readOnly: true,
    }),
  ],
  preview: {
    select: {title: 'tittel'},
    prepare({title}) {
      return {title: title || 'Førespurnad', subtitle: 'Førespurnadsskjema'}
    },
  },
})

export const seksjonTypar = [
  {type: 'seksjonHero'},
  {type: 'seksjonVegar'},
  {type: 'seksjonHolme'},
  {type: 'seksjonBand'},
  {type: 'seksjonLeirliste'},
  {type: 'seksjonTekstRad'},
  {type: 'seksjonHytter'},
  {type: 'seksjonBilete'},
  {type: 'seksjonMatval'},
  {type: 'seksjonVite'},
  {type: 'seksjonSelskapTopp'},
  {type: 'seksjonTodelt'},
  {type: 'seksjonKapasitet'},
  {type: 'seksjonMatband'},
  {type: 'seksjonSteg'},
  {type: 'seksjonKalender'},
  {type: 'seksjonPrisliste'},
  {type: 'seksjonForespurnad'},
]

export const seksjonDokumentTypar = [
  seksjonHero,
  seksjonVegar,
  seksjonNeste,
  seksjonHolme,
  seksjonBand,
  seksjonLeirliste,
  seksjonTekstRad,
  seksjonHytter,
  seksjonBilete,
  seksjonMatval,
  seksjonVite,
  seksjonSelskapTopp,
  seksjonTodelt,
  seksjonKapasitet,
  seksjonMatband,
  seksjonSteg,
  seksjonKalender,
  seksjonPrisliste,
  seksjonForespurnad,
]
