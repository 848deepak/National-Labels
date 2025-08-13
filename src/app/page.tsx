import { Suspense } from 'react'
import HeroSection from '@/components/HeroSection'
import CategoryCards from '@/components/CategoryCards'
import TestimonialsSection from '@/components/TestimonialsSection'
import FeaturesSection from '@/components/FeaturesSection'
import CTASection from '@/components/CTASection'
import Loading from '@/components/Loading'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Suspense fallback={<Loading />}>
        <HeroSection />
        <CategoryCards />
        <FeaturesSection />
        <TestimonialsSection />
        <CTASection />
      </Suspense>
    </main>
  )
}
