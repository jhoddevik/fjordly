import {defineCliConfig} from 'sanity/cli'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'ottu0bcu'
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'

if (projectId === 'tl1nn62y') {
  throw new Error('Fjordly skal ikkje bruke Holmely-prosjektet tl1nn62y.')
}

export default defineCliConfig({
  api: {
    projectId,
    dataset,
  },
})
