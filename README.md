# chnyei.github.io

Personal robotics and embodied AI portfolio for **Kefan Zhao** — <https://chnyei.github.io>.

Built with [Astro](https://astro.build) as a static site with typed data schemas, automated accessibility and HTML validation, and GitHub Actions deployment to GitHub Pages.

## Quick start

```bash
npm ci             # install exact locked dependencies
npm run dev        # http://localhost:4321 with live reload
npm run build      # production build into dist/
npm run verify     # type-check + lint + build + html-validate + Playwright tests
```

## Editing content

| To change…                                  | Edit                             |
| ------------------------------------------- | -------------------------------- |
| A research or project entry (card + page)   | `src/content/projects/<slug>.md` |
| Project categories (filter chips)           | `src/data/categories.ts`         |
| Name, contact links, SEO text, hero, footer | `src/data/site.ts`               |
| Experience timeline                         | `src/data/experience.ts`         |
| Education, skills, awards                   | `src/data/education.ts`          |
| Printable CV (`/cv.html`)                   | `src/data/cv.ts`                 |

## Deployment (GitHub Pages)

`.github/workflows/ci.yml` automatically builds, validates, tests, and deploys `dist/` on every push to `main`.

> **One-time setting on GitHub:** in repository **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**.
