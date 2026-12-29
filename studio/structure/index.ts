import type {StructureResolver} from 'sanity/structure'
import {CalendarIcon, CogIcon, HomeIcon, EnvelopeIcon, TagIcon, MenuIcon, DocumentsIcon, DocumentIcon} from '@sanity/icons'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Innhald')
    .items([
      S.listItem()
        .title('Oppsett')
        .icon(CogIcon)
        .child(S.document().schemaType('siteSettings').documentId('siteSettings').title('Oppsett')),
      S.listItem()
        .title('Navigasjon')
        .icon(MenuIcon)
        .child(S.document().schemaType('navigasjon').documentId('navigasjon').title('Navigasjon')),
      S.listItem().title('Sider').icon(DocumentsIcon).child(S.documentTypeList('side').title('Sider')),
      S.listItem()
        .title('Demoside (utkast)')
        .icon(DocumentIcon)
        .child(
          S.document()
            .schemaType('side')
            .documentId('side-demo')
            .title('Demoside: alle seksjonstypar')
            .initialValueTemplate('demo-side'),
        ),
      S.listItem()
        .title('Romplan (utkast)')
        .icon(DocumentIcon)
        .child(S.document().schemaType('romplan').documentId('romplan').title('Romplan')),
      S.divider(),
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
