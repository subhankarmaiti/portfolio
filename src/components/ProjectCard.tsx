import { Link } from 'react-router'
import type { Project } from '../data/projects.ts'

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link to={`/projects/${project.slug}`} className="card">
      <span className="card-meta">{project.year}</span>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <ul className="tags">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </Link>
  )
}
