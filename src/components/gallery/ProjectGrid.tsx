import { sanityClient } from '@/lib/sanity/client'
import { allProjectsQuery } from '@/lib/sanity/queries'
import { ProjectCard } from './ProjectCard'
import type { ProjectCardData } from '@/types'

async function getProjects(): Promise<ProjectCardData[]> {
  try {
    return await sanityClient.fetch(allProjectsQuery, {}, { next: { revalidate: 60 } })
  } catch {
    return []
  }
}

export async function ProjectGrid() {
  const projects = await getProjects()

  if (projects.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="body-lg">Projects coming soon.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
      {projects.map((project, i) => (
        <ProjectCard
          key={project._id}
          project={project}
          priority={i < 3}
        />
      ))}
    </div>
  )
}
