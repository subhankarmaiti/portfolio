import { Link, useParams } from 'react-router'
import { getProject } from '../data/projects.ts'
import NotFound from './NotFound.tsx'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)

  if (!project) return <NotFound />

  return (
    <article>
      <Link to="/projects" className="back-link">
        ← All projects
      </Link>
      <h1>{project.title}</h1>
      <p className="lead">{project.summary}</p>
      <ul className="tags">
        <li>{project.year}</li>
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      {project.description.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      <div className="actions">
        {project.app && (
          <Link to={`/apps/${project.slug}`} className="button primary">
            Open app
          </Link>
        )}
        {project.docs?.map((doc) => (
          <Link key={doc.slug} to={`/projects/${project.slug}/docs/${doc.slug}`} className="button">
            {doc.title}
          </Link>
        ))}
        {project.liveUrl && (
          <a href={project.liveUrl} className="button" target="_blank" rel="noreferrer">
            Live site ↗
          </a>
        )}
        {project.repoUrl && (
          <a href={project.repoUrl} className="button" target="_blank" rel="noreferrer">
            Source code ↗
          </a>
        )}
      </div>
    </article>
  )
}
