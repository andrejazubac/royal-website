import { NavBar }             from '@/components/layout/NavBar'
import { Footer }             from '@/components/layout/Footer'
import { HeroSection }        from '@/components/sections/HeroSection'
import { IdentitySection }    from '@/components/sections/IdentitySection'
import { ServicesSection }    from '@/components/sections/ServicesSection'
import { StatsSection }       from '@/components/sections/StatsSection'
import { ProcessSection }     from '@/components/sections/ProcessSection'
import { TransformationSection } from '@/components/sections/TransformationSection'
import { WorkSection }        from '@/components/sections/WorkSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { CTASection }         from '@/components/sections/CTASection'

export default function HomePage() {
  return (
    <>
      <NavBar />
      <main>
        <HeroSection />
        <IdentitySection />
        <ServicesSection />
        <StatsSection />
        <ProcessSection />
        <TransformationSection />
        <WorkSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
