import Link from 'next/link'
import Image from 'next/image'
import { imageUrl } from '@/lib/sanity/image'
import type { ProjectCardData } from '@/types'

const PLACEHOLDER = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=75'

interface Props {
  project: ProjectCardData
  priority?: boolean
}

export function ProjectCard({ project, priority = false }: Props) {
  const src = project.coverImage
    ? imageUrl(project.coverImage, { width: 600, height: 500, quality: 75 })
    : PLACEHOLDER

  return (
    <Link
      href={`/projects/${project.slug.current}`}
      className="group block"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#161410]">
        <Image
          src={src}
          alt={project.title}
          fill
          className="object-cover img-premium"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
        />
      </div>

      <div className="mt-4 flex items-start justify-between">
        <div>
          <h2
            className="text-[#F0EBE0] text-xl font-light group-hover:text-[#C9A96E] transition-colors duration-300"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            {project.title}
          </h2>
          <p className="label mt-1 text-[#6B6560]">{project.location}</p>
        </div>
        <div className="text-right shrink-0 ml-4">
          <span className="label text-[#2A2520]">{project.year}</span>
          <br />
          <span className="label text-[#C9A96E] mt-1 capitalize">{project.category}</span>
        </div>
      </div>
    </Link>
  )
}
