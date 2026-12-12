import { useRef } from 'react'
import { process } from '../content'
import { gsap, ScrollTrigger, useGSAP } from '../lib/scroll'
import { SectionLabel, Accent } from './ui'

export default function Process() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.fromTo(
        '.proc__fill',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.proc__list', start: 'top 60%', end: 'bottom 60%', scrub: true } },
      )
      gsap.utils.toArray<HTMLElement>('.proc__step').forEach((step) => {
        ScrollTrigger.create({
          trigger: step,
          start: 'top 62%',
          end: 'bottom 62%',
          toggleClass: 'is-active',
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="proc section" id="process">
      <div className="container proc__grid">
        <div className="proc__aside">
          <SectionLabel index="04">Process</SectionLabel>
          <h2 className="h2" data-reveal>
            <Accent text="From blank page to *inevitable*." />
          </h2>
          <p className="section-head__p" data-reveal>
            A tight, transparent process with you in the room at every decision. No black boxes, no surprise invoices — just momentum.
          </p>
        </div>

        <ol className="proc__list">
          <span className="proc__line">
            <span className="proc__fill" />
          </span>
          {process.map((p, i) => (
            <li className="proc__step" key={p.title}>
              <span className="proc__dot" />
              <span className="proc__num mono">Step 0{i + 1}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <ul>
                {p.out.map((o) => (
                  <li key={o} className="mono">
                    {o}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
