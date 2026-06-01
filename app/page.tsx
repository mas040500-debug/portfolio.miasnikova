import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import MarqueeSection from '@/components/Marquee'
import About from '@/components/About'
import Portfolio from '@/components/Portfolio'
import Experience from '@/components/Experience'
import Contacts from '@/components/Contacts'
import Footer from '@/components/Footer'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-bg-base overflow-x-hidden pt-[70px]">
      <Navigation />
      <Hero />
      <MarqueeSection />
      <About />
      <Portfolio />
      <Experience />
      <Contacts />
      <Footer />
    </main>
  )
}
