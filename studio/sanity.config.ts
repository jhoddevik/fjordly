import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {presentationTool, defineDocuments, defineLocations} from 'sanity/presentation'
import {visionTool} from '@sanity/vision'
import {nbNOLocale} from '@sanity/locale-nb-no'
import {schemaTypes} from './schemas'
import {demoSideVerdi} from './scripts/demo-side.mjs'
import {structure} from './structure'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'ottu0bcu'
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'
const previewUrl = process.env.SANITY_STUDIO_PREVIEW_URL || 'http://localhost:5173'

if (projectId === 'tl1nn62y') {
  throw new Error('Fjordly skal ikkje bruke Holmely-prosjektet tl1nn62y.')
}

function previewOrigin(url: string): string | null {
  try {
    const parsed = new URL(url)
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') return parsed.origin
  } catch {
    // Ugyldig førehandsvisings-URL skal ikkje opne Presentation for andre originar.
  }
  return null
}

const previewAllowOrigin = previewOrigin(previewUrl)

export default defineConfig({
  name: 'fjordly',
  title: 'Fjordly',
  projectId,
  dataset,
  plugins: [
    structureTool({structure}),
    presentationTool({
      title: 'Presentasjon',
      previewUrl: {
        initial: previewUrl,
        previewMode: {
          enable: '/preview/enable',
          disable: '/preview/disable',
        },
      },
      allowOrigins: [
        'http://localhost:3333',
        'http://localhost:3334',
        'http://localhost:5173',
        'http://localhost:5174',
        'http://127.0.0.1:3333',
        'http://127.0.0.1:3334',
        'http://127.0.0.1:5173',
        'http://127.0.0.1:5174',
        ...(previewAllowOrigin ? [previewAllowOrigin] : [])
      ],
      resolve: {
        mainDocuments: defineDocuments([
          {route: '/', filter: `_type == "side" && slug.current == "framside"`},
          {
            route: '/demo',
            filter: `_type == "side" && (slug.current == "demo" || _id in ["side-demo", "drafts.side-demo"])`,
          },
          {route: '/:slug', filter: `_type == "side" && slug.current == $slug`},
        ]),
        locations: {
          side: defineLocations({
            select: {title: 'tittel', slug: 'slug.current'},
            resolve: (doc) => ({
              locations: [
                {
                  title: doc?.title || 'Side',
                  href: doc?.slug === 'framside' ? '/' : `/${doc?.slug || ''}`,
                },
              ],
            }),
          }),
          siteSettings: defineLocations({
            message: 'Oppsettet blir brukt i topp, botn og kontaktflater.',
            locations: [{title: 'Framside', href: '/'}],
          }),
          navigasjon: defineLocations({
            message: 'Navigasjonen styrer hovudmeny og botnlenkjer.',
            locations: [{title: 'Framside', href: '/'}],
          }),
        },
      },
    }),
    visionTool(),
    nbNOLocale(),
  ],
  schema: {
    types: schemaTypes,
    templates: (prev) => [
      ...prev,
      {
        id: 'demo-side',
        title: 'Demoside: alle seksjonstypar',
        schemaType: 'side',
        value: demoSideVerdi,
      },
    ],
  },
})
