import { useEffect, useRef } from 'react'
import { manifesto, stats, services } from '../content'
import { gsap, useGSAP } from '../lib/scroll'
import { SectionLabel } from './ui'

/** CardSwap-style stack: the front discipline card drops away and cycles to the back. */
function CardSwap() {
  const wrap = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const cards = Array.from(wrap.current!.querySelectorAll<HTMLElement>('.swap__card'))
    const n = cards.length
    const order = cards.map((_, i) => i)
    const slot = (i: number) => ({ x: i * 34, y: -i * 38, z: -i * 70, zIndex: n - i, opacity: 1 - i * 0.12 })
    cards.forEach((c, i) => gsap.set(c, { ...slot(i), xPercent: -50, yPercent: -50, skewY: 5, transformOrigin: 'center center', force3D: true }))
    let tl: gsap.core.Timeline | null = null
    const swap = () => {
      const [front, ...rest] = order
      const el = cards[front]
      tl = gsap.timeline()
      tl.to(el, { y: '+=420', opacity: 0, duration: 1.1, ease: 'power3.in' })
      rest.forEach((idx, i) => {
        const s = slot(i)
        tl!.set(cards[idx], { zIndex: s.zIndex }, 0.5).to(cards[idx], { x: s.x, y: s.y, z: s.z, opacity: s.opacity, duration: 1.1, ease: 'expo.out' }, 0.5 + i * 0.12)
      })
      const back = slot(n - 1)
      tl.set(el, { zIndex: back.zIndex, x: back.x, z: back.z, y: back.y + 60 }, 1.1).to(el, { y: back.y, opacity: back.opacity, duration: 1, ease: 'expo.out' }, 1.2)
      order.push(order.shift()!)
    }
    const id = window.setInterval(swap, 3600)
    return () => {
      clearInterval(id)
      tl?.kill()
    }
  }, [])
  return (
    <div ref={wrap} className="swap" data-reveal aria-hidden="true">
      {services.map((s, i) => (
        <div className="swap__card" key={s.title} style={{ ['--a' as string]: s.hue[0], ['--b' as string]: s.hue[1] }}>
          <div className="swap__head">
            <span className="mono">0{i + 1} / 0{services.length}</span>
            <span className="swap__dot" />
          </div>
          <div className={`swap__art swap__art--${i}`}>
            <i /><i /><i />
          </div>
          <h4>{s.title}</h4>
          <ul>{s.tags.map((t) => <li key={t} className="mono">{t}</li>)}</ul>
        </div>
      ))}
    </div>
  )
}

export default function Manifesto() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.fromTo(
        '.manifesto__word',
        { opacity: 0.1, filter: 'blur(6px)' },
        {
          opacity: 1,
          filter: 'blur(0px)',
          ease: 'none',
          stagger: 0.06,
          scrollTrigger: { trigger: '.manifesto__text', start: 'top 80%', end: 'bottom 50%', scrub: true },
        },
      )

      gsap.utils.toArray<HTMLElement>('.stat__num b').forEach((el) => {
        const end = Number(el.dataset.value)
        const o = { v: 0 }
        gsap.to(o, {
          v: end,
          duration: 2,
          ease: 'expo.out',
          onUpdate: () => (el.textContent = String(Math.round(o.v))),
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        })
      })
    },
    { scope: root },
  )

  const tokens = manifesto.split(/(\*[^*]+\*)/g).flatMap((part) => {
    const accent = part.startsWith('*')
    const clean = accent ? part.slice(1, -1) : part
    return clean
      .split(' ')
      .filter(Boolean)
      .map((w) => ({ w, accent }))
  })

  return (
    <section ref={root} className="manifesto section">
      <div className="container">
        <SectionLabel index="01">The studio</SectionLabel>
        <div className="manifesto__grid">
        <p className="manifesto__text">
          {tokens.map((t, i) => (
            <span key={i} className={`manifesto__word ${t.accent ? 'serif grad' : ''}`}>
              {t.w}{' '}
            </span>
          ))}
        </p>
        <CardSwap />
        </div>

        <div className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label} data-reveal>
              <div className="stat__num">
                <b data-value={s.value}>0</b>
                <span>{s.suffix}</span>
              </div>
              <div className="stat__label mono">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
