import { useEffect, useRef } from 'react'
import ShaderCanvas from './ShaderCanvas'
import { flutedGlass } from '../shaders'
import { gsap, useGSAP } from '../lib/scroll'
import { StarButton, GhostButton, anchor } from './ui'
import { services } from '../content'

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null)
  const uniforms = useRef({
    uMouse: { value: [0, 0] as number[] },
    uIntro: { value: 0 },
    uScroll: { value: 0 },
  }).current
  const target = useRef([0, 0])

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      target.current = [(e.clientX / innerWidth) * 2 - 1, -((e.clientY / innerHeight) * 2 - 1)]
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  const onFrame = () => {
    const m = uniforms.uMouse.value
    m[0] += (target.current[0] - m[0]) * 0.035
    m[1] += (target.current[1] - m[1]) * 0.035
  }

  useGSAP(
    () => {
      gsap.to(uniforms.uScroll, {
        value: 1,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.hero__content', {
        yPercent: -14,
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: '20% top', end: '85% top', scrub: true },
      })
    },
    { scope: root },
  )

  useGSAP(
    () => {
      if (!ready) return
      gsap
        .timeline()
        .to(uniforms.uIntro, { value: 1, duration: 2.6, ease: 'power2.out' }, 0)
        .to('.hero__line > span', { y: 0, yPercent: 0, duration: 1.4, ease: 'expo.out', stagger: 0.09 }, 0.1)
        .to('.hero__fade', { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: 0.07 }, 0.55)
    },
    { scope: root, dependencies: [ready] },
  )

  return (
    <section ref={root} className="hero" id="top">
      <ShaderCanvas fragment={flutedGlass} uniforms={uniforms} onFrame={onFrame} className="hero__shader" />
      <div className="hero__shade" />

      <div className="hero__content container">
        <a href="#work" className="hero__badge hero__fade" onClick={anchor}>
          <span className="hero__badge-tag">New</span>
          <span>Now booking projects for 2027</span>
        </a>

        <h1 className="hero__title">
          <span className="hero__line"><span>We design brands</span></span>
          <span className="hero__line">
            <span>
              that <em className="serif">refract</em> attention.
            </span>
          </span>
        </h1>

        <div className="hero__row">
          <p className="hero__lede hero__fade">
            Snowy is an independent design studio crafting identities, websites, product interfaces and motion for founders who refuse to look ordinary.
          </p>
          <div className="hero__ctas hero__fade">
            <StarButton href="#contact">Start a project</StarButton>
            <GhostButton href="#work">See the work</GhostButton>
          </div>
        </div>
      </div>

      <div className="hero__foot container hero__fade">
        <ul className="hero__disciplines">
          {services.map((s, i) => (
            <li key={s.title}>
              <span className="mono">0{i + 1}</span> {s.title}
            </li>
          ))}
        </ul>
        <div className="hero__scroll mono">
          <span className="hero__scroll-track">
            <i />
          </span>
          Scroll
        </div>
      </div>
    </section>
  )
}
