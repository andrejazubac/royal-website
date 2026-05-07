import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './src/sanity/schemaTypes'

export default defineConfig({
  name:    'royal-construction',
  title:   'Royal Construction CMS',

  projectId: 'u6fowdo8',
  dataset:   'production',

  plugins: [
    structureTool(),
    visionTool(),
  ],

  schema: { types: schemaTypes },
})
