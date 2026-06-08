import { projects } from '../data/content'
import { Reveal } from './Reveal'

export function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="container">
        <Reveal>
          <h2 className="section__title">
            Selected <span className="text-gradient">projects</span>
          </h2>
          <p className="section__subtitle">
            Personal experiments and professional work — from AI-powered forms to platforms used across Intuit.
          </p>
        </Reveal>

        <div className="projects__list">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 100}>
              <article className={`projects__card ${project.personal ? 'projects__card--personal' : ''}`}>
                <header className="projects__header">
                  <div>
                    <div className="projects__title-row">
                      <h3 className="projects__title">{project.title}</h3>
                      {project.personal && <span className="projects__badge">Personal</span>}
                    </div>
                    <p className="projects__company">{project.company}</p>
                  </div>
                  <time className="projects__period">{project.period}</time>
                </header>

                <p className="projects__desc">{project.description}</p>

                <ul className="projects__highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="projects__footer">
                  <ul className="projects__tags">
                    {project.tags.map((tag) => (
                      <li key={tag} className="projects__tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  {(project.github || project.liveUrl) && (
                    <div className="projects__links">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="projects__link"
                        >
                          Live demo →
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="projects__link projects__link--github"
                        >
                          GitHub
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
