import Markdown from 'react-markdown'
import { Link, useLoaderData } from 'react-router'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import type { loadProjectDoc } from '../data/projects.ts'
import NotFound from './NotFound.tsx'

export default function ProjectDoc() {
  const doc = useLoaderData<typeof loadProjectDoc>()

  if (!doc) return <NotFound />

  return (
    <article>
      <Link to={`/projects/${doc.projectSlug}`} className="back-link">
        ← About {doc.projectTitle}
      </Link>
      <div className="markdown">
        <Markdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeSlug]}
          components={{
            // In-page links go through the router so ScrollRestoration scrolls to the heading;
            // a plain anchor would have its jump undone by the restored scroll position.
            a: ({ node: _node, href, ...props }) =>
              href?.startsWith('#') ? (
                <Link to={href} {...props} />
              ) : (
                <a href={href} target="_blank" rel="noreferrer" {...props} />
              ),
            // Wide tables scroll on their own instead of stretching the page.
            table: ({ node: _node, ...props }) => (
              <div className="table-scroll">
                <table {...props} />
              </div>
            ),
          }}
        >
          {doc.markdown}
        </Markdown>
      </div>
    </article>
  )
}
