import { useLayoutEffect, useRef } from 'react'
import type { MouseEvent } from 'react'
import { services } from '../content'
import { gsap } from '../lib/scroll'
import { SectionLabel, Accent } from './ui'

type Service = (typeof services)[number]

/** FlowingMenu-style row: a marquee band floods in from whichever edge the cursor enters. */
function Row({ s, i }: { s: Service; i: number }) {
  const row = useRef<HTMLDivElement>(null)
  const band = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)

  const edge = (e: MouseEvent) => {
    const r = row.current!.getBoundingClientRect()
    return e.clientY - r.top < r.height / 2 ? 'top' : 'bottom'
  }

  // Own the transforms in GSAP (y: 0) so the CSS starting offset can't stack with yPercent.
  useLayoutEffect(() => {
    gsap.set(band.current, { y: 0, yPercent: 101 })
    gsap.set(inner.current, { y: 0, yPercent: -101 })
  }, [])

  const canHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

  const enter = (e: MouseEvent) => {
    if (!canHover()) return
    const top = edge(e) === 'top'
    gsap
      .timeline({ defaults: { duration: 0.65, ease: 'expo.out', overwrite: true } })
      .set(band.current, { y: 0, yPercent: top ? -101 : 101 })
      .set(inner.current, { y: 0, yPercent: top ? 101 : -101 })
      .to([band.current, inner.current], { yPercent: 0 })
  }
  const leave = (e: MouseEvent) => {
    const top = edge(e) === 'top'
    gsap
      .timeline({ defaults: { duration: 0.65, ease: 'expo.out', overwrite: true } })
      .to(band.current, { yPercent: top ? -101 : 101 }, 0)
      .to(inner.current, { yPercent: top ? 101 : -101 }, 0)
  }

  const pill = { background: `radial-gradient(120% 140% at 20% 20%, ${s.hue[1]}, ${s.hue[0]} 55%, #0b0c10)` }

  return (
    <div ref={row} className="svc" onMouseEnter={enter} onMouseLeave={leave} data-reveal>
      <div className="svc__base">
        <span className="svc__num mono">0{i + 1}</span>
        <h3 className="svc__title">{s.title}</h3>
        <p className="svc__desc">{s.desc}</p>
        <ul className="svc__tags">
          {s.tags.map((t) => (
            <li key={t} className="mono">
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div ref={band} className="svc__band" aria-hidden="true">
        <div ref={inner} className="svc__band-inner">
          <div className="svc__track">
            {Array.from({ length: 8 }).map((_, k) => (
              <span key={k} className="svc__chunk">
                <span>{s.title}</span>
                <span className="svc__pill" style={pill} />
                <em className="serif">{s.tags[k % s.tags.length]}</em>
                <span className="svc__pill" style={pill} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Services() {
  return (
    <section className="services section" id="services">
      <div className="container">
        <SectionLabel index="02">Capabilities</SectionLabel>
        <div className="section-head">
          <h2 className="h2" data-reveal>
            <Accent text="Four disciplines. *One* obsession." />
          </h2>
          <p className="section-head__p" data-reveal>
            We work across the whole surface of a brand — so your logo, your website, your product and your motion all speak in the same voice.
          </p>
        </div>
        <div className="svc-list">
          {services.map((s, i) => (
            <Row key={s.title} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
