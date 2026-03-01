# Guitar Chord Practice App

## Overview
Web app that displays random guitar chords with SVG fretboard diagrams for practice. Press Enter to cycle through chords.

## Tech Stack
- React 19 + TypeScript + Vite 6
- No external UI/component libraries — chord diagrams are pure SVG

## Commands
- `npm run dev` — start dev server
- `npm run build` — type-check with `tsc -b` then bundle with Vite
- `npm run preview` — preview production build

## Project Structure
```
src/
  main.tsx                  — entry point
  App.tsx                   — main component (random chord state, Enter key listener)
  App.css                   — dark theme styling
  data/chords.ts            — chord definitions (name, frets, startFret, barres)
  components/
    ChordDiagram.tsx        — SVG fretboard renderer
```

## Key Architecture Decisions
- Chord data uses a `frets` array of 6 values (low E → high e): `null` = muted, `0` = open, `1+` = fret number
- `startFret` controls whether the nut is drawn (1 = open position) or a fret number label is shown
- `barres` is optional, used for chords like F with a barre across strings
- ChordDiagram renders everything in a single SVG: nut/fret label, fret lines, string lines (bass strings thicker), open/muted indicators, barre bars, finger dots

## Conventions
- Functional components with hooks only
- No CSS-in-JS; plain CSS in App.css
- No testing framework configured yet
