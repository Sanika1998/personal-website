import { intro, aboutParagraphs, currently } from '../data/content'
import { Reveal } from './Reveal'

export function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <Reveal>
          <h2 className="section__title">
            A little <span className="text-gradient">about me</span>
          </h2>
        </Reveal>

        <div className="about__grid">
          <Reveal delay={100}>
            <p className="about__intro">{intro}</p>
          </Reveal>

          <div className="about__details">
            {aboutParagraphs.map((para, i) => (
              <Reveal key={para} delay={150 + i * 100}>
                <p className="about__para">{para}</p>
              </Reveal>
            ))}

            <Reveal delay={400}>
              <div className="about__currently">
                <h3>Right now</h3>
                <ul>
                  {currently.map((item) => (
                    <li key={item}>
                      <span className="about__dot" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
