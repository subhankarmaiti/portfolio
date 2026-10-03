import { createBrowserRouter } from 'react-router'
import { loadProjectDoc } from './data/projects.ts'
import RootLayout from './layouts/RootLayout.tsx'
import About from './pages/About.tsx'
import AppHost from './pages/AppHost.tsx'
import Contact from './pages/Contact.tsx'
import ErrorPage from './pages/ErrorPage.tsx'
import Home from './pages/Home.tsx'
import Loading from './pages/Loading.tsx'
import NotFound from './pages/NotFound.tsx'
import ProjectDetail from './pages/ProjectDetail.tsx'
import Projects from './pages/Projects.tsx'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: ErrorPage,
    // Shown on first load while a route's loader or lazy chunk is still pending.
    HydrateFallback: Loading,
    children: [
      { index: true, Component: Home },
      { path: 'about', Component: About },
      { path: 'projects', Component: Projects },
      { path: 'projects/:slug', Component: ProjectDetail },
      {
        path: 'projects/:slug/docs/:docSlug',
        loader: ({ params }) => loadProjectDoc(params.slug, params.docSlug),
        // Keeps the Markdown renderer out of the main bundle.
        lazy: { Component: async () => (await import('./pages/ProjectDoc.tsx')).default },
      },
      // The splat lets a hosted app define its own nested routes.
      { path: 'apps/:slug/*', Component: AppHost },
      { path: 'contact', Component: Contact },
      { path: '*', Component: NotFound },
    ],
  },
])
