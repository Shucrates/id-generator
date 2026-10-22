# create your own (custom id)

Make your own pop-culture ID card in the browser. Pick a card, add your photo and details, flip it over, and download a print-ready front and back.

**Live site:** [id.patilshubham.me](https://id.patilshubham.me) · made by [@shuisbored](https://www.instagram.com/shuisbored/)

<p align="center">
  <img src="public/oscorp-card-stacked.png" alt="Oscorp staff ID" height="260">
  <img src="public/tva-loki-card-stacked.png" alt="TVA ID" height="260">
  <img src="public/mclovin-card-stacked.png" alt="McLovin licence" height="260">
</p>

## Cards

| Card | From | Extras |
| --- | --- | --- |
| Oscorp staff ID (Richard Parker) | *The Amazing Spider-Man* | Custom QR code on the back, cutting guides |
| TVA ID (Loki) | *Loki* / *Avengers: Doomsday* | Retro sepia-green photo filter with adjustable intensity |
| McLovin's driver licence | *Superbad* | Draw-your-own signature, scannable PDF417 barcode |

## Features

- Upload a photo and crop it to fit the card
- Edit text by clicking it directly on the card
- 3D flip between the front and back
- Real, scannable QR codes and PDF417 barcodes
- Download the front and back as full-resolution PNGs, bundled in a ZIP
- Default "movie" version or your own custom version of each card
- Win95-style UI with click sounds and confetti on download
- Everything runs in the browser, so your photo is never uploaded anywhere

## Tech stack

- [React 19](https://react.dev) + [Vite](https://vitejs.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- HTML Canvas for rendering the cards
- [react-easy-crop](https://github.com/ValentinH/react-easy-crop) for photo cropping
- [qrcode](https://github.com/soldair/node-qrcode) and [bwip-js](https://github.com/metafloor/bwip-js) for QR codes and barcodes
- [JSZip](https://stuk.github.io/jszip/) for the download bundle
- [canvas-confetti](https://github.com/catdad/canvas-confetti) and [lucide-react](https://lucide.dev) for the fun bits
- Hosted on [Vercel](https://vercel.com)

Built with [Antigravity](https://antigravity.google).

## How it works

Each card is defined as data in `src/config/templates.js`: its canvas size, its default values, and a list of fields. Each field has a type (`text`, `photo`, `qr`, `shape`, …), a position, a font and a colour.

`src/utils/canvasRenderer.js` reads that config and draws the card in layers:

1. Card artwork (PNG backgrounds in `public/`)
2. Your cropped photo
3. Text fields
4. QR code or barcode

The export draws both sides at full resolution, turns them into PNGs and zips them in the browser.

```
src/
├── components/     UI: landing page, template picker, card editor, crop + signature modals, export
├── config/
│   └── templates.js    card definitions (layout, fonts, fields)
├── utils/
│   ├── canvasRenderer.js   draws a card onto a canvas
│   ├── idGenerator.js      QR codes, barcodes, random IDs
│   ├── imageUtils.js       image loading and placeholders
│   ├── fontLoader.js
│   └── soundUtils.js
├── App.jsx
└── main.jsx
public/              card artwork, fonts, stickers and sounds
```

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/Shucrates/id-generator.git
cd id-generator
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build |

## Adding a new card

1. Add the front and back artwork to `public/`.
2. Add a new entry to `TEMPLATES` in `src/config/templates.js` with its size, default values and fields.
3. Point `canvasRenderer.js` at the new artwork for your template's `id`.
4. Run `npm run dev` and line up the field positions against the artwork.

## Deployment notes

The site is a static build on Vercel. After a viral video used up the free tier, `vercel.json` now sets one-year `immutable` cache headers on images, fonts, sounds and templates, and the analytics script was removed. Together these cut repeat requests a lot.

## Requests

Want a card that isn't here yet? DM [@shuisbored](https://www.instagram.com/shuisbored/) on Instagram. Most of the cards on the site started as requests.

## Disclaimer

This is a fan project made for fun. The cards are novelty prop replicas of fictional IDs from films and series. They are not real identification and must not be used as such. All characters, logos and trademarks belong to their respective owners, and this project is not affiliated with or endorsed by them.
