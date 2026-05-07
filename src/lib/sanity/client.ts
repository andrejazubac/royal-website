import { createClient } from 'next-sanity'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const isSanityConfigured = projectId && /^[a-z0-9-]+$/.test(projectId)

export const sanityClient = createClient({
  projectId: isSanityConfigured ? projectId : 'placeholder',
  dataset:   process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
  apiVersion: '2024-01-01',
  useCdn: process.env.NODE_ENV === 'production',
  token: undefined,
})

export { isSanityConfigured }
