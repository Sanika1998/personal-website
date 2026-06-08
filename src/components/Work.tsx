import { workItems } from '../data/content'
import { Reveal } from './Reveal'

export function Work() {
  return (
    <section className="section work" id="work">
      <div className="container">
        <Reveal>
          <h2 className="section__title">
            What I <span className="text-gradient">love building</span>
          </h2>
          <p className="section__subtitle">
            Six years at Intuit — platforms, tools, and experiences that help teams ship better software.
          </p>
        </Reveal>

        <div className="work__grid">
          {workItems.map((item, i) => (
            <Reveal key={item.title} delay={i * 120}>
              <article className="work__card">
                <span className="work__emoji" aria-hidden="true">
                  {item.emoji}
                </span>
                <h3 className="work__card-title">{item.title}</h3>
                <p className="work__card-desc">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
