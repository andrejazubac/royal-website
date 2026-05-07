import { NavBar }      from '@/components/layout/NavBar'
import { Footer }      from '@/components/layout/Footer'
import { ProjectGrid } from '@/components/gallery/ProjectGrid'

export const metadata = {
  title: 'Projects — Royal Construction',
  description: 'Selected residential, commercial, and interior architecture projects by Royal Construction.',
}

export default function ProjectsPage() {
  return (
    <>
      <NavBar />
      <main className="min-h-screen">
        <div className="px-container pt-40 pb-16" style={{ borderBottom: '1px solid var(--border)' }}>
          <span className="label block mb-6">All work</span>
          <h1 className="display-xl max-w-2xl">
            Projects built
            <br />
            to last.
          </h1>
        </div>

        <div className="px-container py-20">
          <ProjectGrid />
        </div>
      </main>
      <Footer />
    </>
  )
}
