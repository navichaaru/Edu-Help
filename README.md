# edu-help

A calm, cheerful, ad-free learning web app built with **React + Vite** for toddlers (around age 2.5–3) to explore letters, numbers, shapes, everyday categories, matching games, and freehand drawing on a tablet. It builds into a plain **static site** (`dist/`) so any parent can host it for free with zero backend.

## What's Inside

- **Letters (A–Z) + Game:** Large, colorful letters paired with friendly illustrations and example words. Switch to **Play Game** for a gentle 3-choice letter discovery game.
- **Numbers (1–10) + Game:** Clear numbers paired with countable groups of objects (like 3 stars), plus a counting **Play Game** mode.
- **Shapes (12 Shapes) + Drag & Drop Game:** Twelve shapes (Circle, Square, Triangle, Star, Heart, Rectangle, Oval, Diamond, Crescent, Pentagon, Hexagon, Semicircle) with everyday examples, plus a drag-and-drop shape sorter game (with tap-to-place fallback).
- **Animals, Vehicles, Birds, Fruits & Vegetables + Games:** Five picture-first discovery modules (8 items each) with spoken names and playful 3-choice **Play Game** modes.
- **Match Lines (Cross-Matching Game):** Draw lines with a finger, stylus, or mouse to connect matching **Pictures**, **Letters**, **Shapes**, or **Numbers** (also supports tap-left, tap-right).
- **Free Draw:** Touch- and stylus-friendly drawing board with 9 large color swatches, 3 brush sizes, an eraser, and a confirmation-protected **Clear** button. Drawings save locally on the device (`localStorage`) and can be erased anytime.
- **Parent Controls:** Always-visible **Home**, **Sound On/Muted**, and **Reset** buttons. No timers, scores, ads, or distracting effects.

## Privacy First

- **Zero data collection:** No accounts, analytics, cookies, or third-party scripts.
- **100% static & offline-friendly:** All illustrations are bundled inline SVGs, and drawing progress stays locally on the tablet in `localStorage`.
- **Graceful audio:** Uses browser Speech Synthesis (`window.speechSynthesis`) and soft Web Audio chimes, while remaining completely usable when muted or if speech synthesis is unavailable.

## Project Structure

```text
Edu-Help/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   ├── favicon.svg
│   └── manifest.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    ├── data/learningData.js
    ├── hooks/
    │   ├── useSwipe.js
    │   ├── useToast.js
    │   └── useDrawingCanvas.js
    ├── utils/
    │   ├── audio.js
    │   └── illustrations.js
    └── components/
        ├── ui/                  # Reusable building blocks
        │   ├── ActivityStage.jsx
        │   ├── ConfirmModal.jsx
        │   ├── Icons.jsx
        │   ├── Illustration.jsx
        │   ├── ModeToggle.jsx
        │   ├── PickerRail.jsx
        │   ├── TapHint.jsx
        │   └── Toast.jsx
        ├── layout/
        │   └── TopBar.jsx
        ├── home/
        │   ├── ActivityCard.jsx
        │   └── HomeView.jsx
        └── activities/
            ├── LettersView.jsx
            ├── NumbersView.jsx
            ├── ShapesView.jsx
            ├── CategoryView.jsx
            ├── MatchLinesView.jsx
            ├── games/
            │   ├── FindMatchGame.jsx
            │   └── ShapeDragGame.jsx
            └── draw/
                ├── BrushPicker.jsx
                ├── ColorPalette.jsx
                └── FreeDrawView.jsx
```

## Local Development

Requires [Node.js](https://nodejs.org/) (v18+).

```bash
npm install
npm run dev
```

To test on a tablet on the same Wi-Fi network:

```bash
npm run dev -- --host
```

## Build & Free Static Hosting

Build the production static site into `dist/`:

```bash
npm run build
```

Because `vite.config.js` sets `base: "./"`, the `dist/` folder works on any static host:

- **Netlify:** Connect your repo with Build command `npm run build` and Publish directory `dist` (or drag-and-drop the `dist/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop)).
- **Vercel / Cloudflare Pages:** Connect your repo; Vite is auto-detected (`npm run build` → `dist`).
- **GitHub Pages:** Upload `dist/` or deploy via GitHub Actions (`actions/deploy-pages`).

## Tip for Tablets (App-Like Mode)

Once hosted over HTTPS:
- **iPad (Safari):** Tap **Share** → **Add to Home Screen**.
- **Android Tablet (Chrome):** Tap menu (`⋮`) → **Add to Home screen** / **Install app**.
