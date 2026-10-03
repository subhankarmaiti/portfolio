import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

export type Project = {
  /** Used in the URL: /projects/:slug and /apps/:slug */
  slug: string
  title: string
  summary: string
  /** Paragraphs shown on the details page */
  description: string[]
  tags: string[]
  year: number
  repoUrl?: string
  /** External deployment, if the project lives somewhere else */
  liveUrl?: string
  /** App hosted inside this site at /apps/:slug, loaded on demand */
  app?: LazyExoticComponent<ComponentType>
}

// Add a project by adding an entry here. To host an app inside the portfolio,
// put it in src/apps/<name>/ with a default export and point `app` at it.
export const projects: Project[] = [
  {
    slug: 'counter',
    title: 'Counter',
    summary: 'A tiny demo app hosted inside the portfolio.',
    description: [
      'A placeholder that shows how an app can live inside this site. It is loaded only when you open it, so it adds nothing to the initial page load.',
      'Replace it with a real project, or copy the folder as a starting point.',
    ],
    tags: ['React', 'Demo'],
    year: 2026,
    app: lazy(() => import('../apps/counter/CounterApp')),
  },
  {
    slug: 'sample-project',
    title: 'Sample Project',
    summary: 'A details-only project with links to code and a live site.',
    description: [
      'Use this kind of entry for work that is deployed elsewhere. Describe the problem, what you built and what you learned.',
    ],
    tags: ['TypeScript', 'Node.js'],
    year: 2025,
    repoUrl: 'https://github.com/your-username/sample-project',
    liveUrl: 'https://example.com',
  },
  {
    slug: 'another-project',
    title: 'Another Project',
    summary: 'A second placeholder so the grid has something to show.',
    description: ['Write-up coming soon.'],
    tags: ['React Native'],
    year: 2024,
  },
]

export function getProject(slug: string | undefined) {
  return projects.find((project) => project.slug === slug)
}
