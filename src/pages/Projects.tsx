import ProjectCard from '../components/ProjectCard.tsx'
import { projects } from '../data/projects.ts'

export default function Projects() {
  return (
    <section>
      <h1>Projects</h1>
      <p className="lead">Things I've built, some of which run right here.</p>
      <div className="grid">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  )
}
