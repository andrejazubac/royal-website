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
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0B] via-transparent to-transparent" />
          <div className="absolute bottom-12 px-container inset-x-0">
            <span className="label block mb-4 capitalize">{project.category} — {project.year}</span>
            <h1 className="display-xl max-w-3xl">{project.title}</h1>
            <p className="label mt-4 text-[#6B6560]">{project.location}</p>
          </div>
        </div>

        {/* Info */}
        <div className="px-container py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 border-b border-[#2A2520]">
          <div className="lg:col-span-4 space-y-8">
            {[
              ['Category', project.category],
              ['Year',     project.year],
              ['Location', project.location],
            ].map(([label, value]) => (
              <div key={label as string}>
                <p className="label">{label as string}</p>
                <p className="text-[#F0EBE0] mt-1 capitalize">{String(value)}</p>
              </div>
            ))}
          </div>
          <div className="lg:col-span-8">
            <p className="body-lg text-[#F0EBE0] text-lg leading-relaxed">{project.description}</p>
          </div>
        </div>

        {/* Gallery */}
        {project.gallery?.length > 0 && (
          <div className="px-container py-20">
            <div className="flex items-center justify-between mb-12">
              <span className="label">Gallery</span>
              <span className="label text-[#6B6560]">{project.gallery.length} images</span>
            </div>
            <ProjectLightbox images={project.gallery} projectTitle={project.title} />
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}
