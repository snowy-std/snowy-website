import { useEffect, useId, useRef, useState } from 'react'
import { getLenis, reducedMotion } from '../lib/scroll'

/** CurvedLoop-style marquee: text flowing along a bent path, nudged by scroll velocity. */
export default function CurvedLoop({ text, speed = 1.1 }: { text: string; speed?: number }) {
  const measure = useRef<SVGTextElement>(null)
  const tp = useRef<SVGTextPathElement>(null)
  const [len, setLen] = useState(0)
  const id = useId().replace(/:/g, '')
  const pathId = `cl-${id}`

  useEffect(() => {
    const measureLen = () => measure.current && setLen(measure.current.getComputedTextLength())
    measureLen()
    document.fonts?.ready.then(measureLen)
  }, [text])

  useEffect(() => {
    if (!len || !tp.current) return
    let off = -len
    let raf = 0
    let dir = 1
    const loop = () => {
      raf = requestAnimationFrame(loop)
      const v = getLenis()?.velocity ?? 0
      if (Math.abs(v) > 0.5) dir = v > 0 ? 1 : -1
      const step = reducedMotion ? 0 : (speed + Math.min(Math.abs(v) * 0.35, 14)) * dir
      off -= step
      if (off <= -len * 2) off += len
      if (off > -len) off -= len
      tp.current!.setAttribute('startOffset', `${off}px`)
    }
    loop()
    return () => cancelAnimationFrame(raf)
  }, [len, speed])

  const reps = len ? Math.ceil(3200 / len) + 3 : 1
  const full = Array(reps).fill(text).join('')

  return (
    <div className="cloop" aria-label={text}>
      <svg viewBox="0 0 1440 185" preserveAspectRatio="xMidYMid meet">
        <defs>
          <path id={pathId} d="M-120,70 Q720,230 1560,70" fill="none" />
          <linearGradient id={`${pathId}-g`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#9fd8ff" />
            <stop offset=".5" stopColor="#f3f1ec" />
            <stop offset="1" stopColor="#ff7a2e" />
          </linearGradient>
        </defs>
        <text ref={measure} className="cloop__text" style={{ visibility: 'hidden' }} x="0" y="0">
          {text}
        </text>
        {len > 0 && (
          <text className="cloop__text" fill={`url(#${pathId}-g)`}>
            <textPath ref={tp} href={`#${pathId}`} startOffset={`${-len}px`} xmlSpace="preserve">
              {full}
            </textPath>
          </text>
        )}
      </svg>
    </div>
  )
}
