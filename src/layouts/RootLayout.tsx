import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import { site } from '../data/site.ts'

const currentYear = new Date().getFullYear()

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function RootLayout() {
  return (
    <>
      <header className="site-header">
        <div className="container">
          <Link to="/" className="brand">
            {site.name}
          </Link>
          <nav aria-label="Main">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'}>
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="container">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container">
          <span>
            © {currentYear} {site.name}
          </span>
          <span className="footer-links">
            {site.socials.map((social) => (
              <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
                {social.label}
              </a>
            ))}
          </span>
        </div>
      </footer>

      <ScrollRestoration />
    </>
  )
}
