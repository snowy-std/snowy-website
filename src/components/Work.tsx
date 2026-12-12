import { useRef } from 'react'
import { work } from '../content'
import { gsap, useGSAP } from '../lib/scroll'
import { SectionLabel, Accent, Arrow } from './ui'

/** Stacked sticky cards: each new case study slides over and pushes the last one back. */
export default function Work() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>('.wcard')
      cards.forEach((card, i) => {
        const next = cards[i + 1]
        if (!next) return
        const st = { trigger: next, start: 'top bottom', end: 'top 14%', scrub: true }
        gsap.to(card.querySelector('.wcard__inner'), { scale: 0.9, ease: 'none', scrollTrigger: st })
        gsap.to(card.querySelector('.wcard__dim'), { opacity: 0.8, ease: 'none', scrollTrigger: { ...st } })
      })
      cards.forEach((card) => {
        const st = { trigger: card, start: 'top bottom', end: 'top 15%', scrub: true }
        gsap.fromTo(card.querySelector('.bn__main'), { y: 90, rotate: -6 }, { y: 0, rotate: -3, ease: 'none', scrollTrigger: st })
        gsap.fromTo(card.querySelector('.bn__s1'), { y: 180, rotate: 10 }, { y: 0, rotate: 5, ease: 'none', scrollTrigger: { ...st } })
        gsap.fromTo(card.querySelector('.bn__s2'), { y: 260, rotate: -12 }, { y: 0, rotate: -6, ease: 'none', scrollTrigger: { ...st } })
        gsap.fromTo(card.querySelector('.bn__ghost'), { xPercent: 6 }, { xPercent: -10, ease: 'none', scrollTrigger: { ...st, end: 'bottom top' } })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="work section" id="work">
      <div className="container">
        <SectionLabel index="03">Selected work</SectionLabel>
        <div className="section-head">
          <h2 className="h2" data-reveal>
            <Accent text="Brands that *earn* a second look." />
          </h2>
          <p className="section-head__p" data-reveal>
            Recent identity systems — from gaming studios to energy drinks. Every one started with a founder who wanted more than “nice”.
          </p>
        </div>

        <div className="wstack">
          {work.map((w, i) => {
            return (
              <article className="wcard" key={`${w.name}-${w.kind}`} style={{ top: `calc(11vh + ${i * 14}px)` }}>
                <a
                  className="wcard__inner"
                  href={w.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={w.video ? `${w.name}, watch the film` : `${w.name}, view case study on Behance`}
                >
                  <header className="wcard__head">
                    <span className="mono">0{i + 1} / 0{work.length}</span>
                    <h3>{w.name}</h3>
                    <span className="wcard__kind">{w.kind}</span>
                    <ul>
                      {w.tags.map((t) => (
                        <li key={t} className="mono">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <span className="mono wcard__year">{w.year}</span>
                    <span className="wcard__go" aria-hidden="true">
                      <Arrow dir="up-right" />
                    </span>
                  </header>
                  <div className="wcard__media">
                    <div className={`bn bn--${w.theme}`}>
                      <span className="bn__ghost" aria-hidden="true">{w.name}</span>
                      <div className="bn__copy">
                        <span className="mono bn__kicker">{w.kind} · {w.year}</span>
                        <h4 className="bn__title">
                          <span className="sr-only">{w.name}</span>
                          {'logoTint' in w && w.logoTint ? (
                            <span
                              className="bn__logo"
                              aria-hidden="true"
                              style={{ aspectRatio: w.logoRatio, background: w.logoTint, WebkitMaskImage: `url(${w.logo})`, maskImage: `url(${w.logo})` }}
                            />
                          ) : (
                            <img className="bn__logo" src={w.logo} alt="" style={{ aspectRatio: w.logoRatio }} />
                          )}
                        </h4>
                        <p className="bn__pitch">{w.pitch}</p>
                        <div className="bn__swatches" aria-hidden="true">
                          {w.swatches.map((c) => (
                            <i key={c} style={{ background: c }} />
                          ))}
                        </div>
                      </div>
                      <div className="bn__stage">
                        {w.video ? (
                          <video className="bn__shot bn__main bn__video" src={w.video} poster={w.poster} muted loop playsInline autoPlay preload="metadata" />
                        ) : (
                          <img className="bn__shot bn__main" src={w.image} alt={`${w.name}, ${w.kind}`} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" style={{ objectPosition: w.position }} />
                        )}
                        <img className="bn__shot bn__s1" src={w.gallery[0]} alt="" loading="lazy" decoding="async" />
                        <img className="bn__shot bn__s2" src={w.gallery[1]} alt="" loading="lazy" decoding="async" />
                      </div>
                    </div>
                    <span className="wcard__view">
                      {w.video ? 'Watch the film' : 'View case study'} <Arrow dir="up-right" />
                    </span>
                  </div>
                  <span className="wcard__dim" aria-hidden="true" />
                </a>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
