import { site, socials } from '../data/site'
import useReveal from '../hooks/useReveal'

export default function Contact() {
  const ref = useReveal()

  return (
    <section className="contact" id="contact" ref={ref}>
      <div className="frame frame--dim" aria-hidden="true" />
      <div className="contact-inner">
        <p className="eyebrow" data-reveal>
          04 — Write to me
        </p>
        <h2 className="display display--contact" data-reveal>
          <span>Hiring, or</span>
          <span className="accent">building something?</span>
        </h2>
        <p className="note" data-reveal>
          Open to internships and freelance work. Send a line and I answer the same day.
        </p>

        <div className="actions" data-reveal>
          <a className="btn" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <a className="btn btn--ghost" href={site.resume} download>
            Résumé · PDF
          </a>
        </div>

        <ul className="socials" data-reveal>
          {socials.map((social) => (
            <li key={social.label}>
              <a href={social.href} target="_blank" rel="noreferrer">
                <span className="social-label">{social.label}</span>
                <span className="social-handle">{social.handle}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
