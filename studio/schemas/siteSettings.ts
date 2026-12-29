import {defineField, defineType} from 'sanity'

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
    defineField({name: 'facebookUrl', title: 'Facebook', type: 'url', group: 'kontakt'}),
    defineField({name: 'giftUrl', title: 'Gåve', type: 'url', group: 'kontakt'}),
    defineField({name: 'vipps', title: 'Vipps for gåve', type: 'string', group: 'kontakt'}),
    defineField({name: 'privacyUrl', title: 'Personvern', type: 'url', group: 'kontakt'}),
    defineField({name: 'volunteerHref', title: 'Bli frivillig', type: 'string', group: 'kontakt'}),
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
