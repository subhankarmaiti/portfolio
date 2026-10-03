import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section className="hero">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p className="lead">That page doesn't exist, or it has moved.</p>
      <div className="actions">
        <Link to="/" className="button primary">
          Back to home
        </Link>
      </div>
    </section>
  )
}
