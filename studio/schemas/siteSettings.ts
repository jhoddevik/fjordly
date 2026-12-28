import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Innstillingar',
  type: 'document',
  fields: [
    defineField({
      name: 'shortName',
      title: 'Namn i menyen',
      type: 'string',
      initialValue: 'Fjordly',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'name',
      title: 'Fullt namn',
      type: 'string',
      initialValue: 'Fjordly Ungdomssenter',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'address',
      title: 'Adresse',
      type: 'object',
      fields: [
        {name: 'street', title: 'Gateadresse', type: 'string'},
        {name: 'postalCode', title: 'Postnummer', type: 'string'},
        {name: 'city', title: 'Poststad', type: 'string'},
      ],
    }),
    defineField({name: 'phone', title: 'Telefon', type: 'string'}),
    defineField({name: 'email', title: 'E-post', type: 'string'}),
    defineField({name: 'owner', title: 'Eigar', type: 'string'}),
    defineField({
      name: 'organizationNumber',
      title: 'Organisasjonsnummer',
      type: 'string',
      initialValue: '929735587',
    }),
    defineField({
      name: 'vippsNumber',
      title: 'Vipps for gåve',
      type: 'string',
      description: 'Stadfest nummeret før lansering. Ikkje bland med Holmely sitt Vipps-nummer.',
    }),
    defineField({name: 'facebookUrl', title: 'Facebook', type: 'url'}),
    defineField({
      name: 'holmelyUrl',
      title: 'Holmely',
      type: 'url',
      initialValue: 'https://holmely.no',
    }),
    defineField({
      name: 'smsAlertUrl',
      title: 'SMS-varsel på pameldinger.no',
      type: 'url',
    }),
    defineField({
      name: 'privacyUrl',
      title: 'Personvern',
      type: 'url',
      initialValue: 'https://www.normisjon.no/personvern/',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Innstillingar'}
    },
  },
})
