import { notFound }          from 'next/navigation'
import Image                  from 'next/image'
import { NavBar }             from '@/components/layout/NavBar'
import { Footer }             from '@/components/layout/Footer'
import { ProjectLightbox }    from '@/components/gallery/ProjectLightbox'
import { sanityClient }       from '@/lib/sanity/client'
import { projectBySlugQuery, allProjectSlugsQuery } from '@/lib/sanity/queries'
import { imageUrl }           from '@/lib/sanity/image'
import type { Project }       from '@/types'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  try {
    const slugs: { slug: string }[] = await sanityClient.fetch(allProjectSlugsQuery)
    return slugs.map(({ slug }) => ({ slug }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  try {
    const project: Project = await sanityClient.fetch(projectBySlugQuery, { slug })
    if (!project) return {}
    return {
      title: `${project.title} — Royal Construction`,
      description: project.description,
    }
  } catch {
    return {}
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  let project: Project | null = null

  try {
    project = await sanityClient.fetch(projectBySlugQuery, { slug })
  } catch {
    // Sanity not configured yet
  }

  if (!project) notFound()

  const coverSrc = project.coverImage
    ? imageUrl(project.coverImage, { width: 1600, quality: 80 })
    : 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80'

  return (
    <>
      <NavBar />
      <main>
        {/* Hero */}
        <div className="relative h-[70vh] overflow-hidden">
          <Image
            src={coverSrc}
            alt={project.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, var(--bg) 0%, transparent 60%)' }} />
          <div className="absolute bottom-12 px-container inset-x-0 z-10">
            <div className="flex items-center gap-3 flex-wrap mb-4">
              <span 
                className="label px-3.5 py-1.5 rounded-full border border-[var(--border)] backdrop-blur-md"
                style={{
                  background: 'color-mix(in srgb, var(--bg-surface) 75%, transparent)',
                  color: 'var(--accent)',
                }}
              >
                {project.category}
              </span>
              <span 
                className="label px-3.5 py-1.5 rounded-full border border-[var(--border)] backdrop-blur-md"
                style={{
                  background: 'color-mix(in srgb, var(--bg-surface) 75%, transparent)',
                  color: 'var(--text-muted)',
                }}
              >
                {project.year}
              </span>
            </div>
            <h1 className="display-xl max-w-4xl text-balance">{project.title}</h1>
            
            <div className="mt-6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
              <span className="label normal-case text-[14px]" style={{ color: 'var(--text-muted)' }}>
                {project.location}
              </span>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="px-container py-24 grid grid-cols-1 lg:grid-cols-12 gap-12" style={{ borderBottom: '1px solid var(--border)' }}>
          <div className="lg:col-span-4 flex flex-col gap-3">
            {[
              ['Category', project.category],
              ['Year',     project.year],
              ['Location', project.location],
            ].map(([label, value]) => (
              <div 
                key={label as string}
                className="flex items-center justify-between gap-4 px-6 py-4 rounded-full border border-[var(--border)]"
                style={{
                  background: 'color-mix(in srgb, var(--bg-surface) 60%, transparent)',
                  boxShadow: '0 8px 30px rgba(0,0,0,0.03)',
                }}
              >
                <span className="label text-[11px]" style={{ color: 'var(--accent)' }}>{label as string}</span>
                <span className="text-[14px] font-semibold capitalize" style={{ color: 'var(--text)' }}>{String(value)}</span>
              </div>
            ))}
          </div>
          <div className="lg:col-span-8 flex items-center">
            <p className="body-lg text-pretty" style={{ color: 'var(--text)', lineHeight: '1.8' }}>{project.description}</p>
          </div>
        </div>

        {/* Gallery */}
        {project.gallery?.length > 0 && (
          <div className="px-container py-24">
            <div className="flex items-center justify-between mb-8 border-b border-[var(--border)] pb-6">
              <span className="label text-[13px] tracking-[0.18em]">Project Gallery</span>
              <span 
                className="label text-[11px] px-3.5 py-1.5 rounded-full border"
                style={{
                  background: 'color-mix(in srgb, var(--bg-surface) 60%, transparent)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-muted)'
                }}
              >
                {project.gallery.length} {project.gallery.length === 1 ? 'image' : 'images'}
              </span>
            </div>
            <ProjectLightbox images={project.gallery} projectTitle={project.title} />
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}
