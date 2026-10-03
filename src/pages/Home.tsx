import { Link } from 'react-router'
import ProjectCard from '../components/ProjectCard.tsx'
import { projects } from '../data/projects.ts'
import { site } from '../data/site.ts'

export default function Home() {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">{site.role}</p>
        <h1>Hi, I'm {site.name}.</h1>
        <p className="lead">{site.tagline}</p>
        <div className="actions">
          <Link to="/projects" className="button primary">
            View projects
          </Link>
          <Link to="/contact" className="button">
            Get in touch
          </Link>
        </div>
      </section>

      <section>
        <div className="section-heading">
          <h2>Recent work</h2>
          <Link to="/projects">All projects →</Link>
        </div>
        <div className="grid">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </>
  )
}
