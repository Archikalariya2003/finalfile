# MD Portfolio Generator

A small Next.js + Tailwind app that converts Markdown into a simple portfolio site and lets you export a ZIP ready for GitHub Pages.

## Features

- Live Markdown editor with preview (react-markdown + rehype-highlight)
- Simple theme switcher (Light / Dark)
- Export a ready-to-deploy ZIP (index.html) using Tailwind via CDN
- Instructions for deploying to GitHub Pages

## Quick start (local)

1. Install dependencies

```powershell
cd c:\Users\Archi\Desktop\internship\second-project
npm install
```

2. Run dev server

```powershell
npm run dev
```

Open http://localhost:3000.

## How export works

The Export button packages a minimal `index.html` (which includes the Tailwind CDN and highlight.js) into a ZIP file. Extract and push the contents to a GitHub repository's `gh-pages` branch or use GitHub Pages from the `main` branch `docs/` folder.

## Deploy to GitHub Pages

Option A — manual (recommended):

- Create a new repository on GitHub.
- Extract the ZIP and push the `index.html` file to the repository's `main` branch under `docs/` (or to the `gh-pages` branch)
- Enable GitHub Pages in repository settings.

Option B — CLI (if you have GitHub CLI configured):

- Create a repo locally, copy the `index.html` into `docs/`, and run `gh repo create` and `gh pages` commands. See GitHub CLI docs.

## Notes & next steps

- The exported HTML uses a minimal markdown->HTML converter implemented in the app; for production-grade exports consider a full remark pipeline to render all markdown constructs server-side.
- Add user authentication + direct GitHub deployment (via OAuth/PAT) as a future enhancement.

## Files of interest

- `pages/index.js` — editor, preview, and export logic
- `pages/_app.js` — theme wrapper and layout
- `styles/globals.css` — Tailwind entry