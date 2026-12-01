import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../data'

export function ProjectCard({
  project,
  featured = false,
}: {
  project: Project
  featured?: boolean
}) {
  return (
    <article
      className={`project-card ${featured ? 'project-card--featured' : ''}`}
    >
      <div className="project-card__visual">
        {project.image ? (
          <img
            src={project.image}
            width="64"
            height="64"
            alt=""
            loading="lazy"
          />
        ) : project.icon ? (
          <project.icon size={38} strokeWidth={1.5} aria-hidden="true" />
        ) : null}
        <h3>{project.name}</h3>
      </div>
      <div className="project-card__body">
        <p className="project-card__tagline">{project.tagline}</p>
        <p className="project-card__description">{project.description}</p>
        <div className="project-card__metadata">
          {project.badge && <span className="badge">{project.badge}</span>}
          <div className="tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
        <div className="project-card__actions">
          <a
            className="project-card__cta"
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.cta}
            <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          {project.androidHref && (
            <a
              className="project-card__cta"
              href={project.androidHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get it on Google Play
              <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
