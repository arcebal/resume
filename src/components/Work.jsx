import { projects } from '../data/projects'
import useReveal from '../hooks/useReveal'

export default function Work({ onOpen }) {
  const ref = useReveal()

  return (
    <section className="work" id="work" ref={ref}>
      <div className="section-head" data-reveal>
        <p className="eyebrow">01 — Selected work</p>
        <h2 className="h2">
          Ten things, <em>finished</em>
        </h2>
        <p className="head-note">Hover a card to see it move. Open it for the full frame.</p>
      </div>

      <div className="grid">
        {projects.map((project, i) => (
          <article className="card" key={project.slug}>
            <button
              type="button"
              className={`card-media${project.portrait ? ' card-media--portrait' : ''}`}
              onClick={(event) => onOpen(i, event.currentTarget)}
              aria-label={project.title}
            >
              {project.images.map((src, n) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  loading={i < 2 ? 'eager' : 'lazy'}
                  width="1600"
                  height="1000"
                  className={n === 0 ? 'is-first' : ''}
                />
              ))}
              <span className="card-open">Open</span>
            </button>

            <div className="card-body">
              <div className="card-top">
                <span className="card-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="card-year">{project.year}</span>
              </div>
              <h3 className="card-title">{project.title}</h3>
              <p className="card-summary">{project.summary}</p>
              <ul className="tags">
                {project.stack.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <div className="card-links">
                {project.live ? (
                  <a href={project.live} target="_blank" rel="noreferrer">
                    Live site
                  </a>
                ) : (
                  <span className="muted">Offline</span>
                )}
                {project.repo ? (
                  <a href={project.repo} target="_blank" rel="noreferrer">
                    Source
                  </a>
                ) : (
                  <span className="muted">Repo private</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
