import {defineField, defineType} from 'sanity'
import {tryggLenkje} from '../../shared/trygg-lenkje.mjs'
import {KlokkeslettInput} from '../components/KlokkeslettInput'

export default defineType({
  name: 'arrangement',
  title: 'Leir og arrangement',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Namn', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({
      name: 'gruppe',
      title: 'Kven',
      type: 'string',
      options: {
        list: [
          {title: 'Barn', value: 'barn'},
          {title: 'Ungdom', value: 'ungdom'},
          {title: 'Vaksen', value: 'vaksen'},
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'startDate',
      title: 'Frå',
      type: 'date',
      description: 'Vel startdato. Sida viser datoen på nynorsk, til dømes 12. og juni 2026.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'startTime',
      title: 'Starttid',
      type: 'string',
      description: 'Valfritt. Til dømes 18:00 for Fjordlydag med middag. Tomt felt viser ikkje klokkeslett.',
      components: {input: KlokkeslettInput},
      validation: (Rule) =>
        Rule.regex(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/, {name: 'klokkeslett'}).error(
          'Skriv klokkeslett som 18:00.',
        ),
    }),
    defineField({
      name: 'endDate',
      title: 'Til',
      type: 'date',
      description: 'Vel sluttdato. Tomt felt tyder same dag som Frå.',
    }),
    defineField({
      name: 'endTime',
      title: 'Sluttid',
      type: 'string',
      description: 'Valfritt. Tomt felt viser ikkje klokkeslett.',
      components: {input: KlokkeslettInput},
      validation: (Rule) =>
        Rule.regex(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/, {name: 'klokkeslett'}).error(
          'Skriv klokkeslett som 18:00.',
        ),
    }),
    defineField({name: 'kven', title: 'Alderstekst', type: 'string'}),
    defineField({
      name: 'externalRegistrationUrl',
      title: 'Lenkje til pameldinger.no',
      type: 'url',
      description: 'Påmelding skjer hos Acta. Fjordly tek ikkje imot påmelding eller betaling.',
      validation: (Rule) =>
        Rule.custom((value: unknown) => {
          if (value === undefined || value === null || value === '') return true
          return tryggLenkje(String(value))
            ? true
            : 'Adressa må vere https, http, mailto, tel eller ein sti som startar med /.'
        }),
    }),
    defineField({name: 'knapp', title: 'Knappetekst', type: 'string', initialValue: 'Meld på'}),
    defineField({name: 'visPaFramsida', title: 'Vis på framsida', type: 'boolean', initialValue: true}),
  ],
  preview: {
    select: {title: 'title', gruppe: 'gruppe', startDate: 'startDate', startTime: 'startTime'},
    prepare({title, gruppe, startDate, startTime}) {
      return {title, subtitle: [gruppe, startDate, startTime].filter(Boolean).join(' · ')}
    },
  },
})
