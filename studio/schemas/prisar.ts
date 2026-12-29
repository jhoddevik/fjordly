import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'prisar',
  title: 'Prisar',
  type: 'document',
  description: 'Lat felta stå tomme til prisane er fastsette. Sida viser då [PRIS].',
  fields: [
    defineField({name: 'hus', title: 'Hovudhuset, kroner per dag', type: 'number'}),
    defineField({name: 'seng', title: 'Overnatting, kroner per person per natt', type: 'number'}),
    defineField({name: 'mat', title: 'Mat, kroner per person per dag', type: 'number'}),
    defineField({name: 'vask', title: 'Sluttreingjering, kroner', type: 'number'}),
  ],
})
