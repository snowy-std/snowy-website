import { useEffect, useRef, useState } from 'react'
import { nav } from '../content'
import { gsap, lockScroll, scrollToTarget, getLenis } from '../lib/scroll'
import { Logo, anchor, Arrow } from './ui'

export default function Nav({ ready }: { ready: boolean }) {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let last = 0
    const onScroll = () => {
      const y = getLenis()?.scroll ?? window.scrollY
      setScrolled(y > 40)
      setHidden(y > 300 && y > last)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    lockScroll(open)
    if (!menu.current) return
    if (open) {
      gsap.fromTo(menu.current, { clipPath: 'circle(0% at 100% 0%)' }, { clipPath: 'circle(150% at 100% 0%)', duration: 0.9, ease: 'expo.inOut' })
      gsap.fromTo('.mmenu__link', { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06, delay: 0.35 })
    } else {
      gsap.to(menu.current, { clipPath: 'circle(0% at 100% 0%)', duration: 0.6, ease: 'expo.inOut' })
    }
  }, [open])

  const go = (href: string) => {
    setOpen(false)
    setTimeout(() => scrollToTarget(href), 350)
  }

  return (
    <>
      <header className={`nav ${ready ? 'is-ready' : ''} ${hidden && !open ? 'is-hidden' : ''} ${scrolled ? 'is-scrolled' : ''}`}>
        <Logo />
        <nav className="nav__pill" aria-label="Primary">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={anchor}>
              <span data-text={n.label}>{n.label}</span>
            </a>
          ))}
        </nav>
        <div className="nav__right">
          <span className="nav__status mono">
            <i /> Booking 2027
          </span>
          <a href="#contact" className="nav__cta" onClick={anchor}>
            Start a project
          </a>
          <button className={`nav__burger ${open ? 'is-open' : ''}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <i />
            <i />
          </button>
        </div>
      </header>

      <div ref={menu} className="mmenu" style={{ clipPath: 'circle(0% at 100% 0%)' }} aria-hidden={!open}>
        <div className="mmenu__glow" />
        <ul>
          {[...nav, { label: 'Contact', href: '#contact' }].map((n, i) => (
            <li key={n.href}>
              <a href={n.href} onClick={(e) => (e.preventDefault(), go(n.href))} tabIndex={open ? 0 : -1}>
                <span className="mmenu__link">
                  <span className="mono">0{i + 1}</span>
                  {n.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a className="mmenu__foot mono" href="https://x.com/BuildwithSnowy" target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
          @BuildwithSnowy <Arrow dir="up-right" />
        </a>
      </div>
    </>
  )
}
