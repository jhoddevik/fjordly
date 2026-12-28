import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {nbNOLocale} from '@sanity/locale-nb-no'
import {schemaTypes} from './schemas'
import {structure} from './structure'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'

if (!projectId) {
  console.warn(
    'SANITY_STUDIO_PROJECT_ID manglar. Opprett eit eige Sanity-prosjekt for Fjordly og set IDen i studio/.env. Ikkje bruk Holmely-prosjektet tl1nn62y.',
  )
}

export default defineConfig({
  name: 'fjordly',
  title: 'Fjordly',
  projectId: projectId || 'placeholder',
  dataset,
  plugins: [structureTool({structure}), visionTool(), nbNOLocale()],
  schema: {
    types: schemaTypes,
  },
})
