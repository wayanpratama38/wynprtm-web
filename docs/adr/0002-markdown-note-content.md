# ADR 0002 — Markdown Files as Note Content Storage

**Status:** Accepted  
**Date:** 2025-01-15

## Context

Notes need to be stored and rendered somewhere. The main alternatives considered:

1. **Local markdown files** — `.md` files committed alongside the source code, rendered at runtime with `react-markdown`.
2. **Headless CMS** (e.g. Contentful, Sanity) — content stored externally, fetched via API at build or runtime.
3. **Database** — content stored in a database, served via a backend API.

The Portfolio is a static site deployed to Cloudflare Workers. There is no backend, no database, and no CMS subscription. Notes are authored infrequently by a single author (the site owner).

## Decision

Notes are stored as `.md` files under `src/content/blog/` and rendered at runtime using `react-markdown` with `remark-gfm` and `rehype-highlight`. Metadata (title, description, tags, reading time, date) is maintained separately in `src/data/blog.ts`.

## Consequences

- **Positive:** Zero external dependencies or costs — no CMS subscription, no API keys, no database.
- **Positive:** Notes are version-controlled alongside the code — history, diffs, and rollback are handled by Git.
- **Positive:** Simple authoring workflow: write a `.md` file, add an entry to `blog.ts`, commit.
- **Negative:** Adding a new Note requires a code deployment, not just a CMS publish action.
- **Negative:** Metadata and content are stored separately (`blog.ts` vs `.md` file) — they can drift out of sync if one is updated without the other.
- **Negative:** Migrating to a CMS later requires extracting all markdown files and their metadata into the new system.
