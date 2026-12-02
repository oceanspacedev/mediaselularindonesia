import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CustomEase } from 'gsap/CustomEase'
import { useGSAP } from '@gsap/react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import VisionMission from './components/VisionMission'
import Team from './components/Team'
import Depots from './components/Depots'
import Brands from './components/Brands'
import Dealer from './components/Dealer'
import Footer from './components/Footer'

gsap.registerPlugin(useGSAP, ScrollTrigger, CustomEase)
// Satu kurva easing untuk seluruh halaman.
CustomEase.create('msi', '0.22,1,0.36,1')

function App() {
  const root = useRef(null)

  // Link langsung seperti /#depo: konten baru ada setelah React render, jadi gulir manual.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  // Satu entrance saat load. Section lain tidak di-fade saat scroll.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-reveal', { opacity: 0, y: 12, duration: 0.5, stagger: 0.06, ease: 'msi' })
      })
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <a
        href="#tentang"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2"
      >
        Lewati ke konten
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <VisionMission />
        <Team />
        <Depots />
        <Brands />
        <Dealer />
      </main>
      <Footer />
    </div>
  )
}

export default App
