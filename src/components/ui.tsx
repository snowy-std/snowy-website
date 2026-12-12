import type { ReactNode, MouseEvent } from 'react'
import { scrollToTarget } from '../lib/scroll'

export function Mark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
        <path d="M16 5v22" />
        <path d="M6.5 10.5l19 11" />
        <path d="M6.5 21.5l19-11" />
      </g>
      <circle cx="16" cy="16" r="2.6" fill="var(--warm)" />
    </svg>
  )
}

export function Logo() {
  return (
    <a
      href="#top"
      className="logo"
      aria-label="Snowy — home"
      onClick={(e) => {
        e.preventDefault()
        scrollToTarget(0)
      }}
    >
      <Mark />
      <span>Snowy</span>
    </a>
  )
}

/** Smooth-scrolls in-page anchors through Lenis. */
export function anchor(e: MouseEvent<HTMLAnchorElement>) {
  const href = e.currentTarget.getAttribute('href')
  if (href?.startsWith('#')) {
    e.preventDefault()
    scrollToTarget(href === '#top' ? 0 : href)
  }
}

export function Arrow({ dir = 'right' }: { dir?: 'right' | 'down' | 'up-right' }) {
  const rot = dir === 'down' ? 90 : dir === 'up-right' ? -45 : 0
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ transform: `rotate(${rot}deg)` }} aria-hidden="true">
      <path d="M1 7h11m0 0L7.5 2.5M12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** StarBorder-style button: two light orbs orbit the pill's border. */
export function StarButton({ href, children, onClick }: { href: string; children: ReactNode; onClick?: (e: MouseEvent<HTMLAnchorElement>) => void }) {
  return (
    <a href={href} className="star-btn" onClick={onClick ?? anchor}>
      <span className="star-btn__orb star-btn__orb--b" />
      <span className="star-btn__orb star-btn__orb--t" />
      <span className="star-btn__inner">
        {children}
        <span className="btn-arrow">
          <Arrow />
          <Arrow />
        </span>
      </span>
    </a>
  )
}

export function GhostButton({ href, children, dir = 'down' }: { href: string; children: ReactNode; dir?: 'down' | 'right' | 'up-right' }) {
  return (
    <a href={href} className="ghost-btn" onClick={anchor}>
      {children}
      <span className="btn-arrow">
        <Arrow dir={dir} />
        <Arrow dir={dir} />
      </span>
    </a>
  )
}

/** Renders "*word*" segments as italic serif accents. */
export function Accent({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/g).map((part, i) =>
        part.startsWith('*') ? (
          <em key={i} className="serif">
            {part.slice(1, -1)}
          </em>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  )
}

export function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <div className="section-label" data-reveal>
      <span className="mono">({index})</span>
      <span className="section-label__line" />
      <span className="mono">{children}</span>
    </div>
  )
}
