import { skills } from '../data/site'
import useReveal from '../hooks/useReveal'

export default function Skills() {
  const ref = useReveal()

  return (
    <section className="band band--paper skills" id="skills" ref={ref}>
      <div className="skills-head">
        <p className="eyebrow" data-reveal>
          03 — Tools
        </p>
        <h2 className="h2" data-reveal>
          What I build with
        </h2>
      </div>

      <dl className="skill-list">
        {skills.map((row) => (
          <div className="skill-row" key={row.group} data-reveal>
            <dt>{row.group}</dt>
            <dd>{row.items.join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
