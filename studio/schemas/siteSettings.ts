import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Innstillingar',
  type: 'document',
  fields: [
    defineField({name: 'shortName', title: 'Kort namn', type: 'string', initialValue: 'Fjordly'}),
    defineField({name: 'name', title: 'Fullt namn', type: 'string', initialValue: 'Fjordly Ungdomssenter'}),
    defineField({
      name: 'address',
      title: 'Adresse',
      type: 'object',
      fields: [
        {name: 'street', title: 'Gate', type: 'string'},
        {name: 'postalCode', title: 'Postnummer', type: 'string'},
        {name: 'city', title: 'Stad', type: 'string'},
      ],
    }),
    defineField({name: 'phone', title: 'Telefon', type: 'string'}),
    defineField({name: 'email', title: 'E-post', type: 'string'}),
    defineField({name: 'owner', title: 'Eigarskap', type: 'string'}),
    defineField({name: 'facebookUrl', title: 'Facebook', type: 'url'}),
    defineField({name: 'giftUrl', title: 'Gåve', type: 'url'}),
    defineField({name: 'privacyUrl', title: 'Personvern', type: 'url'}),
    defineField({name: 'volunteerHref', title: 'Bli frivillig', type: 'string'}),
  ],
})
