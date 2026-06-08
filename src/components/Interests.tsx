import { interests } from '../data/content'
import { Reveal } from './Reveal'

export function Interests() {
  const doubled = [...interests, ...interests]

  return (
    <section className="section interests" id="interests">
      <div className="container">
        <Reveal>
          <h2 className="section__title">
            Things that <span className="text-gradient">spark joy</span>
          </h2>
        </Reveal>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {doubled.map((item, i) => (
            <span key={`${item}-${i}`} className="marquee__item">
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="container">
        <Reveal delay={150}>
          <div className="interests__cloud">
            {interests.map((item, i) => (
              <span
                key={item}
                className="interests__pill"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
