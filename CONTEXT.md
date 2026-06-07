# Context — wynprtm Portfolio

This glossary defines the canonical terms used across this project.
Do not add implementation details here — only domain language.

---

## Terms

### Portfolio
The site as a whole. A personal Portfolio owned by wynprtm that showcases work, achievements, and writing. "Portfolio" is the primary identity of the site, not "personal site" or "blog".

### Workspace
The homepage view (`/`). A three-Pane layout that serves as the main entry point into the Portfolio. Named after the IDE concept of a workspace — a single surface where all areas are visible at once.

### Pane
One column within the Workspace. There are three Panes: **Introduction**, **Project**, and **Blog & Notes**. Each Pane is an independent, scrollable section.

### Note
A piece of writing authored by wynprtm, stored as a markdown file, and accessible under `/blog/:slug`. Notes are written primarily for the author and shared as a bonus — they are not polished publications. Notes carry Tags and a reading-time estimate.

> **Implementation note (not domain):** the code uses `BlogPost` and the route is `/blog`. These are implementation details; the domain term remains **Note**.

### Tag
A color-coded label attached to a Note or a Project. Tags categorize content (e.g. `#tech`, `#life`, `#fun`) and carry a semantic color (`brand`, `green`, `yellow`, `red`, `purple`). A Note or Project can have multiple Tags.

### Project
A piece of software work showcased in the Portfolio. A Project has a title, description, image, logo, Tags, and a link to its repository or site.

### Achievement
A certification, academic milestone, or program completion that demonstrates a skill or credential. Achievements are displayed in the Introduction Pane with a title, description, issuing body logo, and a verification link.
