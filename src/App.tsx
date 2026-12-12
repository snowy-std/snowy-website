import { useEffect, useState } from 'react'
import { initSmoothScroll, gsap, ScrollTrigger, useGSAP } from './lib/scroll'
import Preloader from './components/Preloader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Manifesto from './components/Manifesto'
import Services from './components/Services'
import Work from './components/Work'
import Process from './components/Process'
import CurvedLoop from './components/CurvedLoop'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    initSmoothScroll()
  }, [])

  useEffect(() => {
    if (ready) ScrollTrigger.refresh()
  }, [ready])

  // Generic fade-up for anything tagged data-reveal
  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 36,
        autoAlpha: 0,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      })
    })
  })

  return (
    <>
      <Preloader onDone={() => setReady(true)} />
      <div className="grain" aria-hidden="true" />
      <Nav ready={ready} />
      <main>
        <Hero ready={ready} />
        <Manifesto />
        <Services />
        <Work />
        <CurvedLoop text="Branding ✦ Websites ✦ UI/UX ✦ Motion graphics ✦ " />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
