<div align="center">

# OCEAN DYNASTY BALI

### A considered digital experience for a Cantonese seafood concept.

An independent restaurant redesign concept exploring how editorial design, food imagery, and thoughtful interaction can make a dining website feel as memorable as the table itself.

<p>
  <a href="https://github.com/XsanZ02/ocean-dynasty-bali">Source repository</a>
  &nbsp;·&nbsp;
  <a href="#experience">Explore the experience</a>
  &nbsp;·&nbsp;
  <a href="#getting-started">Run locally</a>
</p>

![Portfolio concept](https://img.shields.io/badge/portfolio-concept-A98B61?style=flat-square&labelColor=101D1C)
![React](https://img.shields.io/badge/React-19-D9CFB9?style=flat-square&logo=react&logoColor=D9CFB9&labelColor=101D1C)
![TypeScript](https://img.shields.io/badge/TypeScript-7-D9CFB9?style=flat-square&logo=typescript&logoColor=D9CFB9&labelColor=101D1C)
![Vite](https://img.shields.io/badge/Vite-8-D9CFB9?style=flat-square&logo=vite&logoColor=D9CFB9&labelColor=101D1C)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-D9CFB9?style=flat-square&logo=tailwindcss&logoColor=D9CFB9&labelColor=101D1C)

</div>

<p align="center">
  <img src="src/assets/images/hero_slide_lobster_1798206637555.jpg" alt="Cantonese lobster dish on a dark jade stone table" width="100%" />
</p>

> **Independent concept — not the official Ocean Dynasty Bali website.** This redesign is an unaffiliated portfolio project. Concept imagery in this repository is for design presentation and should not be interpreted as official restaurant photography.

---

## The idea

Ocean Dynasty Bali is reimagined as a cinematic, editorial dining experience: dark lacquer surfaces, deep jade, warm brass, considered typography, and generous food photography. Rather than treating the site as a static menu, the design guides guests from the restaurant story to its dishes, dining spaces, and a tailored table inquiry.

## Experience

- **Editorial homepage** — a five-scene hero, restaurant story, signature dishes, private dining, and a focused reservation journey.
- **Interactive Food Studio** — arrange photographed ingredients with place, drag, resize, rotate, and deterministic sprinkle tools. The layered cutout mode is currently available for Pearl Lobster.
- **Banquet Table planner** — select signature dishes, choose Main Dining or Private Suite, and set a party size. The selection carries into the reservation inquiry.
- **Reservation drawer** — choose a dining setting, date, time, and guest count; review and copy a local inquiry summary.
- **Thoughtful motion and accessibility** — keyboard-friendly navigation and dialogs, focus management, reduced-motion support, and responsive layouts.

## Visual direction

<p align="center">
  <img src="public/images/food-studio/previews/pearl-lobster-complete.jpg" alt="Pearl Lobster concept plating on dark stoneware" width="48%" />
  &nbsp;
  <img src="src/assets/images/private_dining_collection_1798206977090.jpg" alt="Private dining suite concept interior" width="48%" />
</p>

<p align="center">
  <sub>Food Studio · layered 2D composition</sub>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
  <sub>Private dining · warm wood and bronze</sub>
</p>

**Visual system:** dark lacquer and deep jade, balanced with antique bronze and warm ivory. Cormorant Garamond brings an expressive editorial voice; Manrope keeps navigation and controls clear; DM Mono handles quiet labels and details.

## Built with

| Area | Tools |
| --- | --- |
| UI | React 19, TypeScript 7 |
| Build | Vite 8 |
| Styling | Tailwind CSS 4 and custom CSS design tokens |
| Interaction | Native CSS, Canvas 2D, Pointer Events, browser storage |
| Icons | lucide-react |

The application is a client-side prototype. No booking backend, payment service, or email delivery is connected.

## Getting started

**Requirements:** Node.js 20+ with npm, or Bun.

```bash
git clone https://github.com/XsanZ02/ocean-dynasty-bali.git
cd ocean-dynasty-bali

# Choose one package manager
bun install
# or: npm install

bun run dev
# or: npm run dev
```

The development server runs at `http://localhost:3000`.

### Useful scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Type-check with `tsc --noEmit` |
| `npm run build` | Build the site into `dist/` |
| `npm run build:pages` | Build with the GitHub Pages project path |
| `npm run preview` | Preview the production build locally |

The project does not require environment variables to run. `.env.example` contains unused starter placeholders only.

## Current prototype boundaries

- Reservation details and Food Studio state are stored in the browser for demonstration; inquiries are **not** sent to the restaurant.
- Market-priced dishes are not connected to a live menu or POS system.
- Layered Food Studio cutouts currently support Pearl Lobster; other signature dishes use their complete-image compositions.

## Deployment

The repository includes a GitHub Actions workflow that builds on pushes to `main` using the `/ocean-dynasty-bali/` base path. For the first deployment, enable GitHub Pages and choose **GitHub Actions** as the deployment source in [repository settings](https://github.com/XsanZ02/ocean-dynasty-bali/settings/pages).

After the workflow succeeds, the expected site URL is [xsanz02.github.io/ocean-dynasty-bali](https://xsanz02.github.io/ocean-dynasty-bali/).

## Project structure

```text
src/
├── components/     Page sections, dialogs, and interactive experiences
├── data/           Restaurant, menu, hero, and Food Studio content
├── hooks/          Focus, motion, and viewport behavior
├── types/          Shared TypeScript types
└── utils/          Asset paths, food masks, and ingredient distribution
public/
└── images/         Food Studio cutouts, previews, and ingredient assets
```

## Credits & disclaimer

- This is an independent, unofficial redesign concept for portfolio and educational use. It is not affiliated with, endorsed by, or maintained by Ocean Dynasty Bali.
- Restaurant name and brand references belong to their respective owners. Local imagery is concept material, not official restaurant photography.
- The repository currently has no `LICENSE`; do not assume the project or its assets are licensed for reuse.

<div align="center">

**Designed as a study in hospitality, editorial art direction, and tactile web interaction.**

[View the repository](https://github.com/XsanZ02/ocean-dynasty-bali)

</div>
