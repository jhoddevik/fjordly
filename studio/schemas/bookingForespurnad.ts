import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'bookingForespurnad',
  title: 'Bookingførespurnad',
  type: 'document',
  fields: [
    defineField({name: 'arrangementName', title: 'Namn på arrangement', type: 'string'}),
    defineField({name: 'dateFrom', title: 'Ønska dato frå', type: 'date'}),
    defineField({name: 'dateTo', title: 'Ønska dato til', type: 'date'}),
    defineField({name: 'contactName', title: 'Kontaktperson', type: 'string'}),
    defineField({name: 'phone', title: 'Telefon', type: 'string'}),
    defineField({name: 'email', title: 'E-post', type: 'string'}),
    defineField({name: 'adults', title: 'Tal vaksne', type: 'number'}),
    defineField({name: 'children', title: 'Tal barn', type: 'number'}),
    defineField({name: 'food', title: 'Mat', type: 'text', rows: 3}),
    defineField({name: 'overnight', title: 'Overnatting', type: 'boolean'}),
    defineField({name: 'roomWish', title: 'Romønske', type: 'text', rows: 2}),
    defineField({name: 'allergies', title: 'Allergi', type: 'text', rows: 2}),
    defineField({name: 'notes', title: 'Anna', type: 'text', rows: 3}),
    defineField({
      name: 'submittedAt',
      title: 'Sendt inn',
      type: 'datetime',
      readOnly: true,
    }),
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
        subtitle: [contact, submittedAt ? new Date(submittedAt).toLocaleString('nn-NO') : '']
          .filter(Boolean)
          .join(' · '),
      }
    },
  },
})
