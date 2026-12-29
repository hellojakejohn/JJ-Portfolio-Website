import { Link } from 'wouter'
import type { Project } from '../data/site'

function StatusDot({ project }: { project: Project }) {
  return <span className={`status status-${project.status}`}>● {project.statusLabel}</span>
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card">
      <Link href={`/work/${project.slug}`} className="card-media" aria-label={`${project.name} case study`}>
        <img src={project.image} alt="" loading="lazy" width={1200} height={630} />
      </Link>
      <div className="card-body">
        <div className="card-head">
          <h3>
            <Link href={`/work/${project.slug}`}>{project.name}</Link>
          </h3>
          <StatusDot project={project} />
        </div>
        <p>{project.oneLiner}</p>
        <div className="parts-line">{project.parts.map((p) => p.value.split(' · ')[0]).join(' · ')}</div>
        <div className="card-links">
          <Link href={`/work/${project.slug}`}>Case study →</Link>
          {project.live ? (
            <a href={project.live.href} target="_blank" rel="noreferrer">
              {project.live.label} ↗
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}

export function FeatureCard({ project }: { project: Project }) {
  return (
    <article className="feature">
      <div className="feature-text">
        <div className="kicker">
          {project.role.toUpperCase()} · {project.when.toUpperCase()}
        </div>
        <h3>{project.name}</h3>
        <p>{project.oneLiner}</p>
        <ul className="feature-list">
          {project.built.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <div className="cta-row">
          {project.live ? (
            <a href={project.live.href} target="_blank" rel="noreferrer" className="btn btn-primary">
              Try it at {project.live.label} ↗
            </a>
          ) : null}
          <Link href={`/work/${project.slug}`} className="btn btn-ghost">
            Case study
          </Link>
        </div>
      </div>
      <a className="shot" href={project.live?.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}>
        <img src={project.image} alt={`${project.name} home page`} width={1200} height={630} />
      </a>
    </article>
  )
}
