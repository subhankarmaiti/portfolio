import { createBrowserRouter } from 'react-router'
import RootLayout from './layouts/RootLayout.tsx'
import About from './pages/About.tsx'
import AppHost from './pages/AppHost.tsx'
import Contact from './pages/Contact.tsx'
import ErrorPage from './pages/ErrorPage.tsx'
import Home from './pages/Home.tsx'
import NotFound from './pages/NotFound.tsx'
import ProjectDetail from './pages/ProjectDetail.tsx'
import Projects from './pages/Projects.tsx'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: ErrorPage,
    children: [
      { index: true, Component: Home },
      { path: 'about', Component: About },
      { path: 'projects', Component: Projects },
      { path: 'projects/:slug', Component: ProjectDetail },
      // The splat lets a hosted app define its own nested routes.
      { path: 'apps/:slug/*', Component: AppHost },
      { path: 'contact', Component: Contact },
      { path: '*', Component: NotFound },
    ],
  },
])
