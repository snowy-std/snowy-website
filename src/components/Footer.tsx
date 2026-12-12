import { useEffect, useRef, useState } from 'react'
import { links, nav, services } from '../content'
import { anchor, Arrow, Mark } from './ui'
import { scrollToTarget } from '../lib/scroll'

/** VariableProximity-style wordmark: letters gain weight as the cursor approaches. */
function ProximityWord({ word }: { word: string }) {
  const wrap = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = wrap.current!
    const letters = Array.from(el.querySelectorAll<HTMLSpanElement>('span'))
    let mx = -9999
    let my = -9999
    let raf = 0
    const cur = letters.map(() => 180)
    const onMove = (e: PointerEvent) => {
      mx = e.clientX
      my = e.clientY
    }
    const loop = () => {
      raf = requestAnimationFrame(loop)
      const radius = el.offsetWidth * 0.32
      letters.forEach((l, i) => {
        const r = l.getBoundingClientRect()
        const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2))
        const t = Math.max(0, 1 - d / radius)
        const target = 180 + t * t * (900 - 180)
        cur[i] += (target - cur[i]) * 0.12
        l.style.fontVariationSettings = `'wght' ${cur[i].toFixed(1)}`
      })
    }
    window.addEventListener('pointermove', onMove)
    loop()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])
  return (
    <div ref={wrap} className="foot__word" aria-label={word}>
      {word.split('').map((c, i) => (
        <span key={i} aria-hidden="true">
          {c}
        </span>
      ))}
    </div>
  )
}

function useClock() {
  const [t, setT] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setT(new Date()), 1000 * 15)
    return () => clearInterval(id)
  }, [])
  return t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function Footer() {
  const time = useClock()
  return (
    <footer className="foot">
      <div className="container">
        <div className="foot__top">
          <div className="foot__brand">
            <Mark size={30} />
            <p>
              Independent design studio for brands that want to be <em className="serif">felt</em>, not just seen.
            </p>
          </div>
          <div className="foot__cols">
            <div>
              <span className="mono">Navigate</span>
              {nav.map((n) => (
                <a key={n.href} href={n.href} onClick={anchor}>
                  {n.label}
                </a>
              ))}
            </div>
            <div>
              <span className="mono">Services</span>
              {services.map((s) => (
                <a key={s.title} href="#services" onClick={anchor}>
                  {s.title}
                </a>
              ))}
            </div>
            <div>
              <span className="mono">Elsewhere</span>
              <a href={links.x} target="_blank" rel="noreferrer">
                X <Arrow dir="up-right" />
              </a>
              <a href={links.behance} target="_blank" rel="noreferrer">
                Behance <Arrow dir="up-right" />
              </a>
              <a href={links.instagram} target="_blank" rel="noreferrer">
                Instagram <Arrow dir="up-right" />
              </a>
              <a href={`mailto:${links.email}`}>Email</a>
            </div>
          </div>
        </div>

        <ProximityWord word="Snowy" />

        <div className="foot__bar mono">
          <span>© {new Date().getFullYear()} Snowy Studio</span>
          <span className="foot__time">
            <i /> {time} local · replies within 24h
          </span>
          <button onClick={() => scrollToTarget(0)}>
            Back to top <Arrow dir="up-right" />
          </button>
        </div>
      </div>
    </footer>
  )
}
