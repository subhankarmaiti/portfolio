import { Suspense } from 'react'
import { Link, useParams } from 'react-router'
import { getProject } from '../data/projects.ts'
import NotFound from './NotFound.tsx'

export default function AppHost() {
  const { slug } = useParams()
  const project = getProject(slug)

  if (!project?.app) return <NotFound />

  const App = project.app

  return (
    <section>
      <Link to={`/projects/${project.slug}`} className="back-link">
        ← About {project.title}
      </Link>
      <h1>{project.title}</h1>
      <div className="app-frame">
        <Suspense fallback={<p>Loading…</p>}>
          <App />
        </Suspense>
      </div>
    </section>
  )
}
