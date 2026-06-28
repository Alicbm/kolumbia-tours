import { lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ScrollProgress from './components/ScrollProgress'
import WhatsApp from './components/WhatsApp'

const Tours = lazy(() => import('./components/Tours'))
const WhyUs = lazy(() => import('./components/WhyUs'))
const Destinations = lazy(() => import('./components/Destinations'))
const Included = lazy(() => import('./components/Included'))
const Team = lazy(() => import('./components/Team'))
const Testimonials = lazy(() => import('./components/Testimonials'))
const CTA = lazy(() => import('./components/CTA'))
const Footer = lazy(() => import('./components/Footer'))

function SectionLoader() {
  return (
    <div className="flex items-center justify-center py-24" style={{ background: '#FBF5E6' }}>
      <div className="w-8 h-8 border-2 rounded-full animate-spin"
        style={{ borderColor: 'rgba(27,67,50,0.15)', borderTopColor: '#1B4332' }} />
    </div>
  )
}

export default function App() {
  return (
    <div className="font-body" style={{ background: '#FBF5E6', color: '#1C1917' }}>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Suspense fallback={<SectionLoader />}><Tours /></Suspense>
      <Suspense fallback={<SectionLoader />}><WhyUs /></Suspense>
      <Suspense fallback={<SectionLoader />}><Destinations /></Suspense>
      <Suspense fallback={<SectionLoader />}><Included /></Suspense>
      <Suspense fallback={<SectionLoader />}><Team /></Suspense>
      <Suspense fallback={<SectionLoader />}><Testimonials /></Suspense>
      <Suspense fallback={<SectionLoader />}><CTA /></Suspense>
      <Suspense fallback={<SectionLoader />}><Footer /></Suspense>
      <WhatsApp />
    </div>
  )
}
