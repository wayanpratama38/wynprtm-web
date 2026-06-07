# wynprtm — Portfolio

A personal Portfolio site with an IDE-inspired aesthetic. Built with React, TypeScript, and Vite. Deployed on Cloudflare Workers.

## What's inside

The site has two main areas:

- **Workspace** (`/`) — the homepage. A three-Pane layout (Introduction, Project, Blog & Notes) designed to look and feel like a code editor.
- **Notes** (`/blog`, `/blog/:slug`) — personal writing stored as markdown files and rendered in the browser.

See [`CONTEXT.md`](./CONTEXT.md) for the full domain glossary and [`docs/adr/`](./docs/adr/) for architectural decisions.

## Tech stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [React Router v7](https://reactrouter.com)
- [react-markdown](https://github.com/remarkjs/react-markdown) + [remark-gfm](https://github.com/remarkjs/remark-gfm) + [rehype-highlight](https://github.com/rehypejs/rehype-highlight)
- [Cloudflare Workers](https://workers.cloudflare.com) (via Wrangler)

## Getting started

```sh
npm install
npm run dev
```

## Adding a Note

1. Create a `.md` file in `src/content/blog/`.
2. Add a corresponding entry to `src/data/blog.ts` with title, description, tags, reading time, date, and the filename.
3. Commit and deploy — the Note will appear in the Blog & Notes Pane and at `/blog/:slug`.
