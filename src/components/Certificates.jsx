import { useState } from 'react'
import { certificates } from '../data/site'
import useReveal from '../hooks/useReveal'
import CertModal from './CertModal'

export default function Certificates() {
  const ref = useReveal()
  const [open, setOpen] = useState(null)

  return (
    <section className="band band--paper" id="certificates" ref={ref}>
      <div className="section-head section-head--ink" data-reveal>
        <p className="eyebrow">02 — Papers</p>
        <h2 className="h2">
          Six on the wall
        </h2>
      </div>

      <ol className="cert-list">
        {certificates.map((cert, i) => (
          <li className="cert-row" key={cert.title} data-reveal>
            <button
              type="button"
              className="cert-thumb"
              onClick={() => setOpen(cert)}
              aria-label={`Open ${cert.title}`}
            >
              <img src={cert.image} alt="" loading="lazy" />
            </button>
            <span className="cert-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="cert-title">{cert.title}</span>
            <span className="cert-year">{cert.year}</span>
          </li>
        ))}
      </ol>

      <CertModal cert={open} onClose={() => setOpen(null)} />
    </section>
  )
}
