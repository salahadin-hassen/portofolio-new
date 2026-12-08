# Sahelyon portfolio (next)

The new personal site for Salahadin Hassen: full-stack developer, API integrations and AI automation.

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

## What's where

| Path | Purpose |
| --- | --- |
| `src/data.ts` | All the words: projects, the lab index, links, email |
| `src/components/Hero.tsx` | Hero: headline, actions and the felt character |
| `src/components/FeltCharacter.tsx` | Renderer, camera framing, pointer tracking, adaptive quality |
| `src/character/` | The character: felt shader, head, hair, beard, hoodie, painted backdrop |
| `public/work/` | Project screenshots |
| `public/lab/` | Stills of each lab piece, shown on hover |
