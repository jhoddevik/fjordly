import type {StructureResolver} from 'sanity/structure'
import {
  CalendarIcon,
  CogIcon,
  DocumentIcon,
  HomeIcon,
  MenuIcon,
  CaseIcon,
  EnvelopeIcon,
} from '@sanity/icons'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Innhald')
    .items([
      S.listItem()
        .title('Forside')
        .icon(HomeIcon)
        .child(S.document().schemaType('frontPage').documentId('frontPage').title('Forside')),
      S.listItem().title('Sider').icon(DocumentIcon).child(S.documentTypeList('page').title('Sider')),
      S.listItem().title('Aktuelt').icon(DocumentIcon).child(S.documentTypeList('aktuelt').title('Aktuelt')),
      S.divider(),
      S.listItem()
        .title('Arrangement')
        .icon(CalendarIcon)
        .child(
          S.list()
            .title('Arrangement')
            .items([
              S.listItem().title('Alle').child(S.documentTypeList('arrangement').title('Alle arrangement')),
              S.listItem()
                .title('Acta')
                .child(
                  S.documentTypeList('arrangement')
                    .title('Acta')
                    .filter('_type == "arrangement" && arrangor == "acta"'),
                ),
              S.listItem()
                .title('Fjordly')
                .child(
                  S.documentTypeList('arrangement')
                    .title('Fjordly')
                    .filter('_type == "arrangement" && arrangor == "fjordly"'),
                ),
            ]),
        ),
      S.listItem()
        .title('Bookingførespurnader')
        .icon(EnvelopeIcon)
        .child(S.documentTypeList('bookingForespurnad').title('Bookingførespurnader')),
      S.listItem()
        .title('Ledig stilling')
        .icon(CaseIcon)
        .child(S.documentTypeList('stilling').title('Ledig stilling')),
      S.divider(),
      S.listItem()
        .title('Meny')
        .icon(MenuIcon)
        .child(S.document().schemaType('navigation').documentId('navigation').title('Meny')),
      S.listItem()
        .title('Innstillingar')
        .icon(CogIcon)
        .child(S.document().schemaType('siteSettings').documentId('siteSettings').title('Innstillingar')),
    ])
