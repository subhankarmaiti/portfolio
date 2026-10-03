# Portfolio

Personal portfolio built with React, TypeScript, Vite and React Router.

## Commands

```sh
npm run dev      # start the dev server
npm run build    # type-check and build to dist/
npm run preview  # serve the production build locally
npm run lint     # run oxlint
```

## Routes

| Path              | Page                                             |
| ----------------- | ------------------------------------------------ |
| `/`               | Home                                             |
| `/projects`       | Project list                                     |
| `/projects/:slug` | Project details                                  |
| `/projects/:slug/docs/:docSlug` | A project document, rendered from Markdown |
| `/apps/:slug/*`   | A project's app, hosted inside the site          |
| `/about`          | About                                            |
| `/contact`        | Contact                                          |
| anything else     | 404                                              |

Routes are defined in `src/router.ts`.

## Adding a project

Add an entry to `src/data/projects.ts`. It appears in the project list and gets a details page at
`/projects/<slug>`.

To host the project's app inside the portfolio, create `src/apps/<name>/` with a component as the
default export and reference it from the entry:

```ts
app: lazy(() => import('../apps/<name>/MyApp')),
```

The app is then served at `/apps/<slug>` and is only downloaded when someone opens it.

To attach a document (a test plan, a write-up), put a Markdown file in `src/content/<name>/` and
list it in the entry's `docs`:

```ts
docs: [
  { slug: 'test-plan', title: 'Manual test plan', load: () => import('../content/<name>/test-plan.md?raw') },
],
```

It is served at `/projects/<slug>/docs/<docSlug>` and linked from the project's details page.
Tables, code blocks and in-page heading links are supported.

## Personal details

Name, role, email and social links live in `src/data/site.ts`.

## Deploying

The site uses client-side routing, so the host must serve `index.html` for unknown paths
(an SPA fallback). Otherwise refreshing a page like `/projects/counter` returns a 404.
