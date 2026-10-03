import { site } from '../data/site.ts'

export default function Contact() {
  return (
    <section>
      <h1>Contact</h1>
      <p className="lead">The quickest way to reach me is email.</p>
      <div className="actions">
        <a href={`mailto:${site.email}`} className="button primary">
          {site.email}
        </a>
        {site.socials.map((social) => (
          <a key={social.label} href={social.url} className="button" target="_blank" rel="noreferrer">
            {social.label} ↗
          </a>
        ))}
      </div>
    </section>
  )
}
