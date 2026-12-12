import { useState } from 'react'
import { faq } from '../content'
import { SectionLabel, Accent } from './ui'

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="faq section" id="faq">
      <div className="container faq__grid">
        <div>
          <SectionLabel index="05">FAQ</SectionLabel>
          <h2 className="h2" data-reveal>
            <Accent text="Good *questions*." />
          </h2>
        </div>
        <div className="faq__list">
          {faq.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className={`faq__item ${isOpen ? 'is-open' : ''}`} data-reveal>
                <button className="faq__q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                  <span className="mono">0{i + 1}</span>
                  <span className="faq__qt">{f.q}</span>
                  <span className="faq__icon" aria-hidden="true" />
                </button>
                <div className="faq__a">
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
