import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'bookingForespurnad',
  title: 'Førespurnad',
  type: 'document',
  fields: [
    defineField({name: 'arrangementName', title: 'Kva det gjeld', type: 'string'}),
    defineField({name: 'dateFrom', title: 'Frå', type: 'date'}),
    defineField({name: 'dateTo', title: 'Til', type: 'date'}),
    defineField({name: 'people', title: 'Tal personar', type: 'number'}),
    defineField({name: 'rental', title: 'Hus og hytter', type: 'string'}),
    defineField({name: 'overnight', title: 'Overnatting', type: 'string'}),
    defineField({name: 'food', title: 'Mat', type: 'string'}),
    defineField({name: 'contactName', title: 'Namn', type: 'string'}),
    defineField({name: 'phone', title: 'Telefon', type: 'string'}),
    defineField({name: 'email', title: 'E-post', type: 'string'}),
    defineField({name: 'notes', title: 'Meir', type: 'text', rows: 3}),
    defineField({name: 'submittedAt', title: 'Sendt inn', type: 'datetime', readOnly: true}),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          {title: 'Ny', value: 'ny'},
          {title: 'Under arbeid', value: 'underArbeid'},
          {title: 'Svart', value: 'svart'},
        ],
      },
      initialValue: 'ny',
    }),
  ],
  preview: {
    select: {title: 'arrangementName', contact: 'contactName', submittedAt: 'submittedAt'},
    prepare({title, contact, submittedAt}) {
      return {
        title: title || 'Førespurnad',
        subtitle: [contact, submittedAt ? new Date(submittedAt).toLocaleString('nn-NO') : ''].filter(Boolean).join(' · '),
      }
    },
  },
})
