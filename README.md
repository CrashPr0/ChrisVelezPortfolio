# Christopher Velez's portfolio

The source for [chrisvelez.dev](https://chrisvelez.dev). It's a static site built with Astro, Tailwind CSS and TypeScript, hosted on GitHub Pages.

## Run it locally

You need Node 22.23.4 or newer.

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Local site with live reload |
| `npm run check` | Type check |
| `npm run build` | Build the site into `dist/` |
| `npm run preview` | Serve the built site |

## Where things are

| Path | What's in it |
| --- | --- |
| `src/data/site.ts` | Name, email, links, resume path, homepage proof points |
| `src/data/projects.ts` | Every project: card text, images and full write-up |
| `src/data/experience.ts` | Work experience, used on the homepage and Resume page |
| `src/pages/` | One file per page. `projects/[slug].astro` builds all the project pages |
| `src/components/` | Cards, carousel, nav, footer |
| `src/styles/global.css` | Shared styles, including print |
| `src/assets/images/` | Photos and screenshots, resized and converted during the build |
| `public/` | Files served as they are: resume PDF, icons, sharing images, `site.js` |

## Common edits

**Add a project.** Add an entry to `src/data/projects.ts` and put its images in `src/assets/images/projects/`. Image paths in the data file start at `/images/`, for example `/images/projects/cyverse-hub.webp`. Leave out any optional field you don't know, such as `year`, and the page skips it.

**Change which projects are featured.** Set `featured: 1`, `2`, `3` and so on. Those projects show on the homepage and come first on the Projects page, in that order.

**Update sharing images.** Each project has its own link preview image in `public/images/og/`. After adding a project or changing its main image, run:

```bash
python3 scripts/generate-site-images.py
```

It needs Pillow and the DejaVu Sans font. It also redraws `og-default.png` (used by every other page) and the icons. The text on `og-default.png` is in the script.

**Replace the resume.** Overwrite `public/resume/Christopher_Velez_CV.pdf`. If the file name changes, update `resumePath` in `src/data/site.ts`. The Resume page itself comes from the data files, so update those too.

## Publishing

1. Open a pull request. GitHub runs the type check and build on it.
2. Merge it into `main`. The site deploys on its own (`.github/workflows/deploy.yml`).

The domain is set in `public/CNAME`. To host the site somewhere else, change `SITE_URL` and `BASE_PATH` in the deploy workflow.
