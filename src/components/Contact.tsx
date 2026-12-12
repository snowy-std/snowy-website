import { useEffect, useRef, useState } from 'react'
import ShaderCanvas from './ShaderCanvas'
import { eclipse } from '../shaders'
import { links } from '../content'
import { gsap, useGSAP } from '../lib/scroll'
import { StarButton, Arrow } from './ui'

export default function Contact() {
  const root = useRef<HTMLElement>(null)
  const uniforms = useRef({ uReveal: { value: 0 }, uMouse: { value: [0, 0] as number[] } }).current
  const target = useRef(0)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const onMove = (e: PointerEvent) => (target.current = (e.clientX / innerWidth) * 2 - 1)
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useGSAP(
    () => {
      gsap.to(uniforms.uReveal, {
        value: 1,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'center center', scrub: true },
      })
      gsap.from('.contact__title > span > span', {
        yPercent: 110,
        duration: 1.3,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.contact__title', start: 'top 80%' },
      })
    },
    { scope: root },
  )

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${links.email}`
    }
  }

  return (
    <section ref={root} className="contact" id="contact">
      <ShaderCanvas
        fragment={eclipse}
        uniforms={uniforms}
        className="contact__shader"
        onFrame={() => (uniforms.uMouse.value[0] += (target.current - uniforms.uMouse.value[0]) * 0.03)}
      />
      <div className="contact__inner container">
        <span className="mono contact__kicker">(06) — Let’s talk</span>
        <h2 className="contact__title">
          <span><span>Have an idea worth</span></span>
          <span>
            <span>
              <em className="serif grad">obsessing</em> over?
            </span>
          </span>
        </h2>
        <p className="contact__p">Tell us what you’re building. We reply within 24 hours with honest thoughts and next steps.</p>
        <div className="contact__actions">
          <StarButton href={`mailto:${links.email}?subject=New%20project%20—%20Snowy`} onClick={() => {}}>
            Start a project
          </StarButton>
          <button className="contact__email" onClick={copy}>
            <span className="mono">{copied ? 'Copied to clipboard ✓' : links.email}</span>
          </button>
        </div>
        <div className="contact__socials">
          <a href={links.x} target="_blank" rel="noreferrer">
            X / Twitter <Arrow dir="up-right" />
          </a>
          <a href={links.behance} target="_blank" rel="noreferrer">
            Behance <Arrow dir="up-right" />
          </a>
          <a href={links.instagram} target="_blank" rel="noreferrer">
            Instagram <Arrow dir="up-right" />
          </a>
          <a href={links.linktree} target="_blank" rel="noreferrer">
            Linktree <Arrow dir="up-right" />
          </a>
        </div>
      </div>
    </section>
  )
}
