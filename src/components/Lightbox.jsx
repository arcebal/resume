import { useEffect, useRef, useState } from 'react'

export default function Lightbox({ projects, index, onClose, onIndex }) {
  const isOpen = index >= 0
  const project = isOpen ? projects[index] : null
  const [frame, setFrame] = useState(0)
  const closeRef = useRef(null)
  const touchX = useRef(null)

  useEffect(() => {
    setFrame(0)
  }, [index])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, index])

  if (!isOpen) return null

  function step(direction) {
    onIndex((index + direction + projects.length) % projects.length)
  }

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} gallery`}
      onClick={(event) => {
        if (event.target.dataset.backdrop) onClose()
      }}
      data-backdrop="1"
    >
      <div className="lightbox-panel">
        <button type="button" className="lightbox-close" onClick={onClose} ref={closeRef}>
          Close
        </button>

        <div
          className={`lightbox-stage${project.portrait ? ' lightbox-stage--portrait' : ''}`}
          onTouchStart={(event) => {
            touchX.current = event.touches[0].clientX
          }}
          onTouchEnd={(event) => {
            if (touchX.current === null) return
            const delta = event.changedTouches[0].clientX - touchX.current
            if (Math.abs(delta) > 48) step(delta < 0 ? 1 : -1)
            touchX.current = null
          }}
        >
          <img src={project.images[frame]} alt={`${project.title}, view ${frame + 1}`} />
          <button
            type="button"
            className="lightbox-arrow lightbox-arrow--prev"
            onClick={() => setFrame((f) => (f - 1 + project.images.length) % project.images.length)}
            aria-label="Previous image"
          >
            ‹
          </button>
          <button
            type="button"
            className="lightbox-arrow lightbox-arrow--next"
            onClick={() => setFrame((f) => (f + 1) % project.images.length)}
            aria-label="Next image"
          >
            ›
          </button>
          <div className="lightbox-dots">
            {project.images.map((src, i) => (
              <button
                key={src}
                type="button"
                className={i === frame ? 'is-on' : ''}
                onClick={() => setFrame(i)}
                aria-label={`View ${i + 1}`}
                aria-current={i === frame}
              />
            ))}
          </div>
        </div>

        <div className="lightbox-meta">
          <p className="eyebrow">
            {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')} ·{' '}
            {project.year}
          </p>
          <h3>{project.title}</h3>
          <p className="lightbox-summary">{project.summary}</p>
          <ul className="tags">
            {project.stack.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <div className="lightbox-actions">
            {project.live ? (
              <a className="btn" href={project.live} target="_blank" rel="noreferrer">
                Live site
              </a>
            ) : (
              <span className="btn btn--disabled">Live link soon</span>
            )}
            {project.repo ? (
              <a className="btn btn--ghost" href={project.repo} target="_blank" rel="noreferrer">
                Source
              </a>
            ) : null}
            <button type="button" className="btn btn--ghost" onClick={() => step(1)}>
              Next project
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
