import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

export type ProjectDoc = {
  /** Used in the URL: /projects/:slug/docs/:docSlug */
  slug: string
  title: string
  /** Markdown source, loaded on demand */
  load: () => Promise<{ default: string }>
}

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
  /** Markdown pages served at /projects/:slug/docs/:docSlug */
  docs?: ProjectDoc[]
}

// Add a project by adding an entry here. To host an app inside the portfolio,
// put it in src/apps/<name>/ with a default export and point `app` at it.
// To attach a document, put a Markdown file in src/content/<name>/ and list it in `docs`.
export const projects: Project[] = [
  {
    slug: 'mindvault',
    title: 'MindVault',
    summary: 'A private memory assistant for Android that files what you save and helps you find it later.',
    description: [
      'You put things into MindVault — notes, photos, documents, receipts, links, things you say — and it works out what they are, files them, and helps you find them or act on them later.',
      'Everything is stored on the phone and encrypted there. Nothing is uploaded unless you turn on Google Drive backup yourself.',
    ],
    tags: ['Android', 'Offline-first', 'Encrypted'],
    year: 2026,
    docs: [
      {
        slug: 'test-plan',
        title: 'Manual test plan',
        load: () => import('../content/mindvault/test-plan.md?raw'),
      },
    ],
  },
  {
    slug: 'sms-sense',
    title: 'SMS Sense',
    summary: 'An SMS app for Android that sorts your messages and picks out the reminders and spending in them.',
    description: [
      'SMS Sense files personal conversations, transactions and promotions into their own folders, so offers never bury a message from a person. It picks out one-time codes, turns bills, journeys and deliveries into reminders, and summarises account activity from bank and card messages.',
      'It works fully offline. The app has no internet permission, so everything is worked out on the phone and nothing leaves it.',
    ],
    tags: ['Android', 'Offline', 'Jetpack Compose'],
    year: 2026,
    docs: [
      {
        slug: 'tester-guide',
        title: 'Guide for testers',
        load: () => import('../content/sms-sense/tester-guide.md?raw'),
      },
    ],
  },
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

export async function loadProjectDoc(slug: string | undefined, docSlug: string | undefined) {
  const project = getProject(slug)
  const doc = project?.docs?.find((doc) => doc.slug === docSlug)
  if (!project || !doc) return null

  const { default: markdown } = await doc.load()
  return { projectSlug: project.slug, projectTitle: project.title, markdown }
}
