import Link from 'next/link'
import Image from 'next/image'
import { sanityClient } from '@/lib/sanity/client'
import { featuredProjectsQuery } from '@/lib/sanity/queries'
import { imageUrl } from '@/lib/sanity/image'
import type { ProjectCardData } from '@/types'

const PLACEHOLDER_PROJECTS: ProjectCardData[] = [
  {
    _id: '1',
    title: 'The Residence, Belgrade',
    slug: { current: 'the-residence-belgrade' },
    category: 'residential',
    year: 2024,
    location: 'Belgrade, Serbia',
    // @ts-expect-error placeholder
    coverImage: null,
  },
  {
    _id: '2',
    title: 'Meridian Office Tower',
    slug: { current: 'meridian-office-tower' },
    category: 'commercial',
    year: 2023,
    location: 'Novi Sad, Serbia',
    // @ts-expect-error placeholder
    coverImage: null,
  },
  {
    _id: '3',
    title: 'Villa Karadjordevo',
    slug: { current: 'villa-karadjordevo' },
    category: 'residential',
    year: 2023,
    location: 'Karadjordevo',
    // @ts-expect-error placeholder
    coverImage: null,
  },
]

const PLACEHOLDER_IMAGES = [
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=75', // [REPLACE] project 1
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=75', // [REPLACE] project 2
  'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=75', // [REPLACE] project 3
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

  return (
    <section className="px-container py-section" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="flex items-end justify-between mb-16">
        <span className="label">05 — Selected Work</span>
        <Link
          href="/projects"
          className="label transition-colors duration-300"
          style={{ color: 'var(--text-dim)' }}
        >
          All projects &#8594;
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {projects.slice(0, 3).map((project, i) => {
          const isLarge = i === 0
          const imgSrc = project.coverImage
            ? imageUrl(project.coverImage, { width: isLarge ? 1200 : 600, quality: 80 })
            : PLACEHOLDER_IMAGES[i]

          return (
            <Link
              key={project._id}
              href={`/projects/${project.slug.current}`}
              className={`group block overflow-hidden ${isLarge ? 'lg:col-span-7' : 'lg:col-span-5'}`}
            >
              <div className={`relative overflow-hidden ${isLarge ? 'aspect-[4/3]' : 'aspect-square'}`} style={{ background: 'var(--bg-surface)' }}>
                <Image
                  src={imgSrc}
                  alt={project.title}
                  fill
                  className="object-cover img-premium"
                  sizes={isLarge ? '(max-width: 1024px) 100vw, 58vw' : '(max-width: 1024px) 100vw, 42vw'}
                />
                <div className="absolute inset-0 transition-all duration-500" style={{ background: 'rgba(14,13,11,0.2)' }} />
              </div>

              <div className="mt-5 flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-light" style={{ fontFamily: 'var(--font-playfair)', color: 'var(--text)' }}>
                    {project.title}
                  </h3>
                  <p className="label mt-1" style={{ color: 'var(--text-dim)' }}>{project.location}</p>
                </div>
                <span className="label mt-1 transition-colors duration-300" style={{ color: 'var(--border)' }}>
                  {project.year}
                </span>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
