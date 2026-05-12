import { NavBar } from '@/components/layout/NavBar'
import { Footer } from '@/components/layout/Footer'
import { ContactPageContent } from '@/components/sections/ContactPageContent'

export const metadata = {
  title: 'Contact - Royal Construction',
  description: 'Start a project with Royal Construction.',
}

export default function ContactPage() {
  return (
    <>
      <NavBar />
      <ContactPageContent />
      <Footer />
    </>
  )
}
