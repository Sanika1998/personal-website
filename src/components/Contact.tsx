import { personal } from '../data/content'
import { Reveal } from './Reveal'

export function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <Reveal>
          <div className="contact__card">
            <div className="contact__glow" aria-hidden="true" />

            <h2 className="contact__title">
              Let&apos;s <span className="text-gradient">talk</span>
            </h2>
            <p className="contact__text">
              Whether it&apos;s a project, a role, or just a friendly hello — my inbox is always open.
            </p>

            <div className="contact__links">
              <a href={`mailto:${personal.email}`} className="contact__link">
                <span className="contact__icon">✉️</span>
                <span>
                  <span className="contact__label">Email</span>
                  <span className="contact__value">{personal.email}</span>
                </span>
              </a>
              <a href={`tel:${personal.phone.replace(/\s/g, '')}`} className="contact__link">
                <span className="contact__icon">📱</span>
                <span>
                  <span className="contact__label">Phone</span>
                  <span className="contact__value">{personal.phone}</span>
                </span>
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__link"
              >
                <span className="contact__icon">🔗</span>
                <span>
                  <span className="contact__label">LinkedIn</span>
                  <span className="contact__value">Connect with me →</span>
                </span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
