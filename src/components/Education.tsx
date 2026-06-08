import { education } from '../data/content'
import { Reveal } from './Reveal'

export function Education() {
  return (
    <section className="section education" id="education">
      <div className="container">
        <Reveal>
          <h2 className="section__title">
            <span className="text-gradient">Education</span>
          </h2>
          <p className="section__subtitle">
            Where it all started — a strong foundation in computer science and software engineering.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <article className="education__card">
            <div className="education__icon" aria-hidden="true">
              🎓
            </div>
            <div className="education__content">
              <h3 className="education__degree">{education.degree}</h3>
              <p className="education__institution">
                {education.institution}
                <span className="education__location"> · {education.location}</span>
              </p>
            </div>
            <div className="education__meta">
              <time className="education__period">{education.period}</time>
              <span className="education__cgpa">CGPA {education.cgpa}</span>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
