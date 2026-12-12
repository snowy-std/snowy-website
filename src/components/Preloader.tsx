import { useRef } from 'react'
import { gsap, useGSAP, reducedMotion } from '../lib/scroll'
import { Mark } from './ui'

export default function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const counter = { v: 0 }
      const num = root.current!.querySelector('.pre__num')!
      const tl = gsap.timeline()
      if (reducedMotion) {
        tl.to(root.current, { autoAlpha: 0, duration: 0.3 }).add(onDone)
        return
      }
      tl.from('.pre__mark', { scale: 0.4, rotate: -90, opacity: 0, duration: 0.9, ease: 'expo.out' })
        .from('.pre__word span', { yPercent: 120, duration: 0.9, ease: 'expo.out', stagger: 0.04 }, 0.1)
        .to(counter, {
          v: 100,
          duration: 1.5,
          ease: 'power2.inOut',
          onUpdate: () => (num.textContent = String(Math.round(counter.v)).padStart(3, '0')),
        }, 0)
        .to('.pre__bar i', { scaleX: 1, duration: 1.5, ease: 'power2.inOut' }, 0)
        .to('.pre__inner', { yPercent: -30, opacity: 0, duration: 0.7, ease: 'power3.in' }, '+=0.1')
        .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, '-=0.35')
        .add(onDone, '-=0.75')
        .set(root.current, { display: 'none' })
    },
    { scope: root },
  )

  return (
    <div ref={root} className="pre" style={{ clipPath: 'inset(0 0 0% 0)' }}>
      <div className="pre__inner">
        <div className="pre__mark">
          <Mark size={44} />
        </div>
        <div className="pre__word" aria-label="Snowy">
          {'Snowy'.split('').map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </div>
        <div className="pre__meta mono">
          <span>Design studio — est. for the bold</span>
          <span className="pre__num">000</span>
        </div>
        <div className="pre__bar">
          <i />
        </div>
      </div>
    </div>
  )
}
