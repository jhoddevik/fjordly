import {defineField, defineType} from 'sanity'
import {tryggLenkje} from '../../shared/trygg-lenkje.mjs'

const LENKJE_FEIL = 'Adressa må vere https, http, mailto, tel eller ein sti som startar med /.'

function sjekkLenkje(value: unknown) {
  if (value === undefined || value === null || value === '') return true
  return tryggLenkje(String(value)) ? true : LENKJE_FEIL
}

export default defineType({
  name: 'siteSettings',
  title: 'Oppsett',
  type: 'document',
  groups: [
    {name: 'stad', title: 'Stad', default: true},
    {name: 'kontakt', title: 'Kontakt'},
    {name: 'praktisk', title: 'Praktisk'},
  ],
  fields: [
    defineField({name: 'shortName', title: 'Kort namn', type: 'string', initialValue: 'Fjordly', group: 'stad'}),
    defineField({
      name: 'name',
      title: 'Fullt namn',
      type: 'string',
      initialValue: 'Fjordly Ungdomssenter',
      group: 'stad',
    }),
    defineField({
      name: 'address',
      title: 'Adresse',
      type: 'object',
      group: 'stad',
      fields: [
        {name: 'street', title: 'Gate', type: 'string'},
        {name: 'postalCode', title: 'Postnummer', type: 'string'},
        {name: 'city', title: 'Stad', type: 'string'},
      ],
    }),
    defineField({name: 'orgNr', title: 'Org.nr.', type: 'string', group: 'stad'}),
    defineField({name: 'owner', title: 'Eigarskap', type: 'string', group: 'stad'}),
    defineField({
      name: 'phone',
      title: 'Telefon',
      type: 'string',
      description: 'Stadkontakt. Ikkje legg inn personlege nummer før dei er stadfesta.',
      group: 'kontakt',
    }),
    defineField({name: 'email', title: 'E-post', type: 'string', group: 'kontakt'}),
    defineField({
      name: 'facebookUrl',
      title: 'Facebook',
      type: 'url',
      group: 'kontakt',
      validation: (Rule) => Rule.custom(sjekkLenkje),
    }),
    defineField({
      name: 'giftUrl',
      title: 'Gåve',
      type: 'url',
      group: 'kontakt',
      validation: (Rule) => Rule.custom(sjekkLenkje),
    }),
    defineField({name: 'vipps', title: 'Vipps for gåve', type: 'string', group: 'kontakt'}),
    defineField({
      name: 'privacyUrl',
      title: 'Personvern',
      type: 'url',
      group: 'kontakt',
      validation: (Rule) => Rule.custom(sjekkLenkje),
    }),
    defineField({
      name: 'volunteerHref',
      title: 'Bli frivillig',
      type: 'string',
      group: 'kontakt',
      validation: (Rule) => Rule.custom(sjekkLenkje),
    }),
    defineField({
      name: 'tilkomst',
      title: 'Tilkomst',
      type: 'text',
      rows: 3,
      group: 'praktisk',
    }),
    defineField({
      name: 'tilrettelegging',
      title: 'Tilrettelegging',
      type: 'text',
      rows: 3,
      group: 'praktisk',
    }),
    defineField({name: 'batar', title: 'Båtar', type: 'text', rows: 3, group: 'praktisk'}),
    defineField({name: 'bubil', title: 'Bubil', type: 'text', rows: 3, group: 'praktisk'}),
  ],
})
