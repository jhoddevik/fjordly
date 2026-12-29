import type {StructureResolver} from 'sanity/structure'
import {CalendarIcon, CogIcon, HomeIcon, EnvelopeIcon, TagIcon} from '@sanity/icons'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Innhald')
    .items([
      S.listItem()
        .title('Innstillingar')
        .icon(CogIcon)
        .child(S.document().schemaType('siteSettings').documentId('siteSettings').title('Innstillingar')),
      S.listItem().title('Leirar og arrangement').icon(CalendarIcon).child(S.documentTypeList('arrangement').title('Leirar og arrangement')),
      S.listItem().title('Hytter').icon(HomeIcon).child(S.documentTypeList('hytte').title('Hytter')),
      S.divider(),
      S.listItem().title('Opptatte periodar').icon(CalendarIcon).child(S.documentTypeList('opptattPeriode').title('Opptatte periodar')),
      S.listItem()
        .title('Prisar')
        .icon(TagIcon)
        .child(S.document().schemaType('prisar').documentId('prisar').title('Prisar')),
      S.divider(),
      S.listItem()
        .title('Førespurnader')
        .icon(EnvelopeIcon)
        .child(S.documentTypeList('bookingForespurnad').title('Førespurnader')),
    ])
