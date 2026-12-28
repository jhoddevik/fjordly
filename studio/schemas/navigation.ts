import {defineField, defineType} from 'sanity'

const menuItemFields = [
  {name: 'title', title: 'Tittel', type: 'string', validation: (Rule: {required: () => unknown}) => Rule.required()},
  {
    name: 'href',
    title: 'Lenkje',
    type: 'string',
    description: 'Til dømes /leirar eller https://…',
    validation: (Rule: {required: () => unknown}) => Rule.required(),
  },
]

export default defineType({
  name: 'navigation',
  title: 'Meny',
  type: 'document',
  fields: [
    defineField({
      name: 'mainMenu',
      title: 'Hovudmeny',
      type: 'array',
      of: [{type: 'object', fields: menuItemFields}],
    }),
    defineField({
      name: 'moreMenu',
      title: 'Meir',
      type: 'array',
      of: [{type: 'object', fields: menuItemFields}],
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Meny'}
    },
  },
})
