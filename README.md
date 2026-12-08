# Sahelyon portfolio (next)

The new personal site for Salahadin Hassen: full-stack developer: web applications, API integrations and workflow automation.

The hero is a real-time 3D needle-felted version of Salahadin (Three.js, shell-textured wool) that follows the cursor, glances at the button you're about to press, nods when you copy the email and winks if you click his face. The character engine came from the Mainframe piece in the lab (`design-inpo/mainframe`).

## Run

```sh
npm install
npm run dev
```

## Build

```sh
npm run build   # type-checks, then writes dist/
```

## Deploy

```sh
npx wrangler deploy   # builds, then uploads dist/ to the sahelyon-portfolio Worker
```

The Worker serves the static build at **sahelyon.com** (custom domain in `wrangler.json`).
The previous site lives on at **v1.sahelyon.com** (the `sahelyon-website` Worker, from the sahelion-portfolio repo).

## What's where

| Path | Purpose |
| --- | --- |
| `src/data.ts` | All the words: projects (featured, grid, in development), filter groups, links, email |
| `src/components/Hero.tsx` | Hero: headline, actions and the felt character |
| `src/components/FeltCharacter.tsx` | Renderer, camera framing, pointer tracking, adaptive quality |
| `src/character/` | The character: felt shader, head, hair, beard, hoodie, painted backdrop |
| `src/components/Projects.tsx` | Projects section: featured rows, filterable grid, in-development list |
| `src/components/Capabilities.tsx`, `About.tsx`, `Contact.tsx` | The remaining sections and the footer |
| `public/projects/` | Real screenshots as WebP (`-960`, plus `-1440` for featured projects) |
| `public/og.jpg` | Social preview image, a 1200×630 capture of the hero |

The 3D character is lazy-loaded in its own chunk, so the rest of the page renders before it arrives.
