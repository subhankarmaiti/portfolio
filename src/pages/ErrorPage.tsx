import { isRouteErrorResponse, useRouteError } from 'react-router'

export default function ErrorPage() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : 'Unknown error'

  return (
    <main className="container">
      <section className="hero">
        <p className="eyebrow">Error</p>
        <h1>Something went wrong</h1>
        <p className="lead">{message}</p>
        <div className="actions">
          <a href="/" className="button primary">
            Back to home
          </a>
        </div>
      </section>
    </main>
  )
}
