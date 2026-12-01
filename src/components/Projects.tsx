import { saasProjects, fossProjects } from '../data'
import { ProjectCard } from './ProjectCard'
import { FossShowcase } from './FossShowcase'

export function Projects() {
  return (
    <div className="projects" id="work">
      <section className="section projects__section" id="platforms" aria-label="Astral Hive SaaS platforms">
        <div className="container">
          <header className="projects__heading">
            <h2 id="saas-heading">SaaS platforms</h2>
            <p>
              Platforms for businesses, individuals, families, and friends. From
              managing queues to organizing work and everyday life, each one
              makes it easier to get things done together.
            </p>
          </header>
          <div className="projects__grid projects__grid--saas">
            {saasProjects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </div>
      </section>
      <section className="section projects__section projects__section--foss" id="open-source" aria-label="Astral Hive FOSS contributions">
        <div className="container">
          <header className="projects__heading">
            <h2 id="foss-heading">Our contribution<br />to open source.</h2>
            <p>
              Free and open-source software for the community. Tools to create,
              organize, and work with — with source code you can explore, use,
              and build on.
            </p>
          </header>
          <FossShowcase projects={fossProjects} />
        </div>
      </section>
    </div>
  )
}
