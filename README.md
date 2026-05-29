# Maison Aurelia — Olymaris Hotel Website with Direct Booking

A premium cinematic, bilingual hotel website template for Maison Aurelia, built as a frontend-only Olymaris demo. It includes immersive landing sections, direct booking flow, mock room and offer data, gallery lightbox, contact form, and localStorage-powered admin management.

## Run

```bash
npm run dev
```

Open http://localhost:5173.

## Build

```bash
npm run build
```

The static output is written to `dist/`.

## Vercel deployment

This repository includes `vercel.json` so Vercel uses `npm run build`, publishes the `dist/` directory, and rewrites client-side routes back to `index.html`.
