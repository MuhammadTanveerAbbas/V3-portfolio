<div align="center">

<img src="public/icon-512.png" alt="Tanveer site icon: black rounded square with a white M" width="80" />

# V3 Portfolio

Tanveer's personal portfolio. A small, fast static site built with React and Vite.

</div>

---

## What it is

The third version of my portfolio, by Tanveer, a B2B-focused software developer building web software. It shows who I am, the projects I built, the tools I work with, and how to reach me. Every project card opens the live site and its source code.

## Stack

| Layer | Choice |
| --- | --- |
| UI | React 18 |
| Build | Vite 7 |
| Styling | Tailwind CSS 3, colors from CSS variables |
| Routing | react-router-dom 6 |
| Motion | lenis smooth scroll and CSS animations |
| Sound | Web Audio API, audio element fallback |
| Icons | react-icons |

## Features

- Light and dark theme with a toggle, remembered in `localStorage`
- A project strip with per-project colors and a soft dither background
- Each project card opens a panel with two links: live site and source code
- Services list with hover preview cards showing official tech brand icons
- A cursor click splash that adapts to the theme
- Interface sounds for clicks and theme switches, with a speaker toggle
- Signature, sign-off and FAQ sections
- Full SEO set: title, description, robots, Open Graph and Twitter cards, a 1200 by 630 OG image, favicon set, web manifest and Person JSON-LD
- Works on phones from 360 px wide and up

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: intro, projects, focus, stack, FAQ, sign-off |
| `*` | Not found |

## Getting started

1. Install dependencies.
   ```sh
   pnpm install
   ```
2. Start the dev server at http://localhost:3000.
   ```sh
   pnpm dev
   ```
3. Build for production into `dist/`.
   ```sh
   pnpm build
   ```
4. Preview the production build.
   ```sh
   pnpm preview
   ```

`pnpm lint` exists, but the repo has no ESLint config yet, so it fails until one is added.

## Customizing

Almost all of the site's text and data lives in one file: `src/data/config.json`.

| Key | What it does |
| --- | --- |
| `name`, `job` | Name and role, used in the header |
| `desc` | One line shown under the bio |
| `aboutDesc` | The bio. The first sentence is the lead, the rest is split into its own paragraph |
| `email` | Contact address, also used in the mailto links |
| `status` | `on` shows the "available for new projects" line, anything else hides it |
| `hireMeLink` | Where "Work with me" points |
| `projects` | Project cards: icon, name, stack line, 7-word tagline, live link, repo link, and a color list |
| `social` | Social rows: icon name (for example `SiGithub`) and link |

Each project's `project-colors` list drives its card palette and dither tint. Use colors taken from the project's own icon.

Theme colors live as CSS variables in `src/index.css`. Tailwind maps them in `tailwind.config.js`, and dark mode switches them through the `.dark` class on `<html>`.

## Interface sound

Two short MP3s live in `public/Sounds/`: `mouse-click-sound.mp3` and `switch-sound.mp3`. The speaker button in the header turns sound on and off, saved as `portfolio-sound` in `localStorage`.

Playback goes through the Web Audio API, with both files decoded once at load so a click starts instantly. If that is unavailable, it falls back to plain audio elements. To use your own sounds, replace the files and keep the same names.

## Project structure

```
src/
  components/   reusable UI pieces (nav, footer, projects, dither, splash and more)
  pages/        Home, PageNotFound
  routes/       the route table
  data/         config.json and its reader
  lib/          interface sounds and the shared tech icon map
  assets/       images, profile photo and brand marks
public/         icons, OG image, manifest, fonts, project icons, Sounds
index.html      head meta tags, icon links and JSON-LD
```

## Deployment

`pnpm build` produces a static `dist/` folder. Upload it to any static host, for example Vercel, and make sure unknown routes fall back to `index.html` for the router.

## Links

- GitHub: https://github.com/MuhammadTanveerAbbas
- LinkedIn: https://www.linkedin.com/in/muhammadtanveerabbas/
- X: https://x.com/m_tanveerabbas

---

<div align="center">

Designed and developed by Muhammad Tanveer Abbas

</div>
