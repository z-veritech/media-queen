# Manoranjana Gupta — The Media Queen of India

React + Vite personal website with a **broadcast TV** UI theme.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build

```bash
npm run build
npm run preview
```

## Stack

- **React 19** + **Vite 6**
- **React Router** for client-side navigation
- Static assets in `public/`
- Legacy static HTML preserved in `legacy/`

## Routes

| Path | Page |
|------|------|
| `/` | Home |
| `/thought-leader` | The Thought Leader |
| `/media-powerhouse` | The Media Powerhouse |
| `/policy-advisor` | Public Policy Commentary |
| `/political-commentary` | Political Commentary |
| `/the-core-personal` | The Core & Personal |

## Design

The UI is structured like a television broadcast platform:

- TV screen bezels and scanline overlays
- Channel guide (EPG) navigation for role pages
- ON AIR / LIVE badges and lower-third graphics
- Breaking news ticker
- Dark broadcast studio color palette

## Deploy

Configured for Netlify (`public/_redirects` for SPA routing). Build output is in `dist/`.
