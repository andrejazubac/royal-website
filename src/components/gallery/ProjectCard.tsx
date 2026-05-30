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
      className="group block relative p-4 rounded-[32px] border border-[var(--border)] transition-all duration-500 hover:border-[var(--accent)] hover:shadow-[0_16px_54px_rgba(0,0,0,0.08)]"
      style={{
        background: 'color-mix(in srgb, var(--bg-surface) 35%, transparent)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]" style={{ background: 'var(--bg-surface)' }}>
        <Image
          src={src}
          alt={project.title}
          fill
          className="object-cover img-premium"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
        />
        {/* Floating Category Tag */}
        <span 
          className="absolute top-4 right-4 label px-3 py-1.5 rounded-full border text-[10px] backdrop-blur-md"
          style={{
            background: 'color-mix(in srgb, var(--bg) 65%, transparent)',
            borderColor: 'var(--border)',
            color: 'var(--accent)',
          }}
        >
          {project.category}
        </span>
      </div>

      <div className="mt-5 px-2 pb-2">
        <h3
          className="text-2xl font-light tracking-tight group-hover:text-[var(--accent)] transition-colors duration-300"
          style={{ fontFamily: 'var(--font-playfair)', color: 'var(--text)' }}
        >
          {project.title}
        </h3>
        
        <div className="mt-4 flex items-center justify-between gap-2 flex-wrap">
          <div 
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border text-[11px] font-medium"
            style={{
              background: 'color-mix(in srgb, var(--bg-surface) 80%, transparent)',
              borderColor: 'var(--border)',
              color: 'var(--text-muted)'
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
            <span>{project.location}</span>
          </div>
          <span 
            className="label text-[11px] px-3 py-1.5 rounded-full border"
            style={{
              background: 'color-mix(in srgb, var(--bg-surface) 80%, transparent)',
              borderColor: 'var(--border)',
              color: 'var(--text-dim)'
            }}
          >
            {project.year}
          </span>
        </div>
      </div>
    </Link>
  )
}
