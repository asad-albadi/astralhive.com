import { saasProjects, fossProjects } from '../data'
import { ProjectCard } from './ProjectCard'

export function Projects() {
  return (
    <div className="projects" id="work">
      <section className="section projects__section" aria-labelledby="saas-heading">
        <div className="container">
          <header className="projects__heading">
            <h2 id="saas-heading">Astral Hive SaaS platforms</h2>
            <p>
              Platforms for businesses, individuals, families, and friends. From
              managing queues to organizing work and everyday life, each one
              makes it easier to get things done together.
            </p>
          </header>
          <div className="projects__grid projects__grid--saas">
            {saasProjects.map((project) => (
              <ProjectCard key={project.name} project={project} featured />
            ))}
          </div>
        </div>
      </section>
      <section className="section projects__section projects__section--foss" aria-labelledby="foss-heading">
        <div className="container">
          <header className="projects__heading">
            <h2 id="foss-heading">Astral Hive FOSS contributions</h2>
            <p>
              Free and open-source software for the community. Tools to create,
              organize, and work with — with source code you can explore, use,
              and build on.
            </p>
          </header>
          <div className="projects__grid projects__grid--foss">
            {fossProjects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
