import { site } from '../data/site'

export default function Hero() {
  return (
    <header className="hero">
      <div className="frame" aria-hidden="true" />
      <span className="edge edge--left" aria-hidden="true">
        Index
      </span>
      <span className="edge edge--right" aria-hidden="true">
        Write to me
      </span>

      <nav className="topbar">
        <div className="topbar-links">
          <a href="#work">Work</a>
          <a href="#certificates">Certificates</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <div className="hero-main">
        <div className="hero-portrait" aria-hidden="true">
          <img src="/profile.png" alt="" />
        </div>
        <div className="hero-copy">
          <p className="kicker">
            {site.role} <span className="dot">·</span> {site.location}
          </p>
          <h1 className="display">
            <span>John Clifford</span>
            <span className="accent">Ceballos</span>
          </h1>
          <p className="note">
            Ten shipped projects — commerce, inventory, reminders, and one world you can walk
            through. I build the whole thing, from schema to the last screen.
          </p>
          <div className="actions">
            <a className="btn" href="#contact">
              Get in touch
            </a>
            <a className="btn btn--ghost" href={site.resume} download>
              Résumé · PDF
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
