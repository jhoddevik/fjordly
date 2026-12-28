import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {nbNOLocale} from '@sanity/locale-nb-no'
import {schemaTypes} from './schemas'
import {structure} from './structure'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'ottu0bcu'
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'

if (projectId === 'tl1nn62y') {
  throw new Error('Fjordly skal ikkje bruke Holmely-prosjektet tl1nn62y.')
}

export default defineConfig({
  name: 'fjordly',
  title: 'Fjordly',
  projectId,
  dataset,
  plugins: [structureTool({structure}), visionTool(), nbNOLocale()],
  schema: {
    types: schemaTypes,
  },
})
