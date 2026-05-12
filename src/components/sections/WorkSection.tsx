import { sanityClient } from '@/lib/sanity/client'
import { featuredProjectsQuery } from '@/lib/sanity/queries'
import type { ProjectCardData } from '@/types'
import { WorkSectionView } from './WorkSectionView'

const PLACEHOLDER_PROJECTS: ProjectCardData[] = [
  {
    _id: '1',
    title: 'The Residence, Moscow',
    slug: { current: 'the-residence-moscow' },
    category: 'residential',
    year: 2025,
    location: 'Moscow, Russia',
    // @ts-expect-error placeholder
    coverImage: null,
  },
  {
    _id: '2',
    title: 'Private Interior, Belgrade',
    slug: { current: 'private-interior-belgrade' },
    category: 'interior',
    year: 2024,
    location: 'Belgrade, Serbia',
    // @ts-expect-error placeholder
    coverImage: null,
  },
  {
    _id: '3',
    title: 'Commercial Fit-Out',
    slug: { current: 'commercial-fit-out' },
    category: 'commercial',
    year: 2024,
    location: 'Russia',
    // @ts-expect-error placeholder
    coverImage: null,
  },
]

async function getProjects(): Promise<ProjectCardData[]> {
  try {
    return await sanityClient.fetch(featuredProjectsQuery, {}, { next: { revalidate: 60 } })
  } catch {
    return []
  }
}

export async function WorkSection() {
  const sanityProjects = await getProjects()
  const projects = sanityProjects.length > 0 ? sanityProjects : PLACEHOLDER_PROJECTS

  return <WorkSectionView projects={projects} />
}
