# janus-docs

This is a Next.js application generated with
[Create Fumadocs](https://github.com/fuma-nama/fumadocs).

Run development server:

```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

Open http://localhost:3000 with your browser to see the result.

## Project README pages

The Identicons, Domus, Container and KaC pages are generated from their project
READMEs. Edit the README in the project repository to change the page content.
The mapping, repository names and fallback revisions live in
`scripts/readme-projects.ts`. KaC is checked out locally as `kac`.

Run `bun run dev` to synchronize on startup and watch for changes. Run
`bun run sync:readmes` to synchronize once. The build and type-check commands
also synchronize first.

The synchronizer writes pages to `.generated/docs` and copies relative image
and other asset references to `public/projects/<repository>/`. External URLs
are preserved. Page titles, descriptions and sidebar settings come from each
page's `meta.json` in `content/docs`. Other documentation pages remain
editable in `content/docs`.

When a sibling checkout is absent, synchronization fetches the README and its
assets from the configured GitHub revision. Set the revision in
`readme-projects.ts` to a commit SHA for reproducible standalone builds.
Standalone builds need network access to GitHub.

## Explore

In the project, you can see:

- `lib/source.ts`: Code for content source adapter, [`loader()`](https://fumadocs.dev/docs/headless/source-api) provides the interface to access your content.
- `lib/layout.shared.tsx`: Shared options for layouts, optional but preferred to keep.

| Route                     | Description                                            |
| ------------------------- | ------------------------------------------------------ |
| `app/(home)`              | Landing page. Top bar links live in `lib/layout.shared.tsx`. |
| `app/blog`                | Blog index and posts, using the default Fumadocs home layout. |
| `app/docs`                | Documentation. Sidebar sections are per component.     |
| `app/governance`          | Governance notes (realms, disabled features, data).    |
| `app/api/search/route.ts` | The Route Handler for search.                          |

### Fumadocs MDX

Collections are defined with the [Macro API](https://fumadocs.dev/docs/mdx/macro) in `lib/source.ts`.

Read the [Introduction](https://fumadocs.dev/docs/mdx) for further details.

## Learn More

To learn more about Next.js and Fumadocs, take a look at the following
resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js
  features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [Fumadocs](https://fumadocs.dev) - learn about Fumadocs
