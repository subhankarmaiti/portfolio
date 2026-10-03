import { site } from '../data/site.ts'

const skills = ['React', 'TypeScript', 'Node.js', 'HTML & CSS']

export default function About() {
  return (
    <section>
      <h1>About</h1>
      <p className="lead">
        I'm {site.name}, a {site.role.toLowerCase()}.
      </p>
      <p>
        This is placeholder text. Write a few sentences about who you are, what you work on and
        what you're looking for.
      </p>

      <h2>Skills</h2>
      <ul className="tags">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  )
}
