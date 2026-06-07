# ADR 0001 — IDE-Inspired Visual Theme

**Status:** Accepted  
**Date:** 2025-01-01

## Context

A Portfolio site needs a visual identity. Common choices are a minimal personal site, a design-forward creative portfolio, or a developer-centric layout. The site owner is a developer and wanted the aesthetic to reflect that identity directly.

## Decision

The entire UI is designed to look and feel like an IDE (specifically inspired by VS Code):

- Traffic-light window controls in the Header
- Breadcrumb path (`wynprtm / portofolio / workspace`) mimicking a file path
- Pane-based layout resembling editor columns
- Syntax color tokens (`text-syntax-keyword`, `text-syntax-string`, `text-syntax-func`, etc.) used for decorative text
- `code-tag-chip` styled labels resembling code tokens
- A monospace font used throughout for labels and metadata

This decision was made from the first commit and shapes the entire design system.

## Consequences

- **Positive:** Strong, memorable visual identity that immediately communicates the owner's developer background.
- **Positive:** A coherent design system flows naturally from the IDE metaphor (panes, chips, breadcrumbs, syntax colors).
- **Negative:** Deviating from this theme in future features will feel inconsistent — all new UI must respect the IDE metaphor.
- **Negative:** Conventional UI component libraries (e.g. shadcn/ui defaults) may clash and require significant restyling.
