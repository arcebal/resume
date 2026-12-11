import { useEffect, useRef } from 'react'

export default function CertModal({ cert, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!cert) return
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [cert, onClose])

  if (!cert) return null

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={cert.title}
      onClick={(event) => {
        if (event.target.dataset.backdrop) onClose()
      }}
      data-backdrop="1"
    >
      <div className="lightbox-panel lightbox-panel--single">
        <button type="button" className="lightbox-close" onClick={onClose} ref={closeRef}>
          Close
        </button>
        <div className="lightbox-stage">
          <img src={cert.image} alt={cert.title} />
        </div>
        <div className="lightbox-meta">
          <p className="eyebrow">{cert.year}</p>
          <h3>{cert.title}</h3>
        </div>
      </div>
    </div>
  )
}
