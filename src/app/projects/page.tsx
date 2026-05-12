import { NavBar } from '@/components/layout/NavBar'
import { Footer } from '@/components/layout/Footer'
import { ProjectGrid } from '@/components/gallery/ProjectGrid'
import { ProjectsPageHeader } from '@/components/gallery/ProjectsPageHeader'

export const metadata = {
  title: 'Projects - Royal Construction',
  description: 'Selected residential, commercial, and interior architecture projects by Royal Construction.',
}

export default function ProjectsPage() {
  return (
    <>
      <NavBar />
      <main className="min-h-screen">
        <ProjectsPageHeader />

        <div className="px-container py-20">
          <ProjectGrid />
        </div>
      </main>
      <Footer />
    </>
  )
}
