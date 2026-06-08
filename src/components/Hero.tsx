import { personal } from '../data/content'

export function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__orbs" aria-hidden="true">
        <span className="orb orb--1" />
        <span className="orb orb--2" />
        <span className="orb orb--3" />
      </div>

      <div className="container hero__inner">
        <p className="hero__wave anim-slide-up" style={{ animationDelay: '100ms' }}>
          👋 Hello, I&apos;m
        </p>

        <h1 className="hero__title anim-slide-up" style={{ animationDelay: '200ms' }}>
          <span className="hero__title-gradient">{personal.firstName}</span>
          <span className="hero__title-last">Surse</span>
        </h1>

        <p className="hero__tagline anim-slide-up" style={{ animationDelay: '350ms' }}>
          {personal.tagline}
        </p>

        <p className="hero__role anim-slide-up" style={{ animationDelay: '450ms' }}>
          {personal.role} · {personal.location}
        </p>

        <div className="hero__actions anim-slide-up" style={{ animationDelay: '550ms' }}>
          <a href="#about" className="btn btn--primary">
            <span>Get to know me</span>
          </a>
          <a href={`mailto:${personal.email}`} className="btn btn--ghost">
            Drop a line
          </a>
        </div>

        <div className="hero__scroll anim-fade-in" style={{ animationDelay: '900ms' }} aria-hidden="true">
          <span className="hero__scroll-line" />
          scroll
        </div>
      </div>
    </section>
  )
}
