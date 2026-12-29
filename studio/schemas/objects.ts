import {defineField, defineType} from 'sanity'
import {tryggLenkje} from '../../shared/trygg-lenkje.mjs'

const LENKJE_FEIL = 'Adressa må vere https, http, mailto, tel eller ein sti som startar med /.'

function sjekkLenkje(value: unknown) {
  if (value === undefined || value === null || value === '') return true
  return tryggLenkje(String(value)) ? true : LENKJE_FEIL
}

export const lenkje = defineType({
  name: 'lenkje',
  title: 'Lenkje',
  type: 'object',
  fields: [
    defineField({name: 'tekst', title: 'Tekst', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({
      name: 'href',
      title: 'Adresse',
      type: 'string',
      validation: (Rule) => Rule.required().custom(sjekkLenkje),
    }),
    defineField({
      name: 'stil',
      title: 'Stil',
      type: 'string',
      options: {
        list: [
          {title: 'Burgunder knapp', value: 'knapp'},
          {title: 'Beige knapp', value: 'beige'},
          {title: 'Rosa knapp', value: 'rosa'},
          {title: 'Tekstlenkje', value: 'lenkje'},
        ],
        layout: 'radio',
      },
      initialValue: 'knapp',
    }),
  ],
  preview: {
    select: {title: 'tekst', subtitle: 'href'},
  },
})

export const biletRef = defineType({
  name: 'biletRef',
  title: 'Bilete',
  type: 'object',
  fields: [
    defineField({
      name: 'bilete',
      title: 'Bilete i Sanity',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'sti',
      title: 'Lokal biletsti',
      type: 'string',
      description: 'Brukt når det ikkje er lasta opp bilete, til dømes /bilete/fly.jpg.',
    }),
    defineField({name: 'alt', title: 'Alt-tekst', type: 'string'}),
  ],
})

export const navigasjonLenkje = defineType({
  name: 'navigasjonLenkje',
  title: 'Menylenke',
  type: 'object',
  fields: [
    defineField({name: 'tekst', title: 'Tekst', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({
      name: 'href',
      title: 'Adresse',
      type: 'string',
      validation: (Rule) => Rule.required().custom(sjekkLenkje),
    }),
    defineField({
      name: 'knapp',
      title: 'Vis som knapp',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {title: 'tekst', subtitle: 'href'},
  },
})

export const romIPlan = defineType({
  name: 'romIPlan',
  title: 'Rom',
  type: 'object',
  fields: [
    defineField({name: 'nummer', title: 'Romnummer', type: 'string'}),
    defineField({
      name: 'sengerUtkast',
      title: 'Sengetal i 2022-planen',
      type: 'string',
      description: 'Tal frå romplanen. Ikkje vis på sida før Fjordly stadfestar tala.',
    }),
    defineField({name: 'merknad', title: 'Merknad', type: 'string'}),
  ],
  preview: {
    select: {title: 'nummer', subtitle: 'sengerUtkast'},
  },
})

export const hytteIPlan = defineType({
  name: 'hytteIPlan',
  title: 'Hytte i romplan',
  type: 'object',
  fields: [
    defineField({name: 'namn', title: 'Namn', type: 'string'}),
    defineField({
      name: 'sengerUtkast',
      title: 'Sengetal i 2022-planen',
      type: 'string',
      description: 'Tal frå romplanen. Sida viser [TAL SENGER] til tala er stadfesta.',
    }),
    defineField({name: 'standard', title: 'Standard', type: 'string'}),
    defineField({name: 'kjoken', title: 'Kjøken og opphald', type: 'text', rows: 2}),
    defineField({name: 'rom', title: 'Rom', type: 'array', of: [{type: 'romIPlan'}]}),
  ],
  preview: {
    select: {title: 'namn', subtitle: 'sengerUtkast'},
  },
})
