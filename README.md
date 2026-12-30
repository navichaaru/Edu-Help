# edu-help

A calm, cheerful, ad-free learning web app built with **React + Vite** for toddlers (around age 2.5–3) to explore letters, numbers, shapes, everyday categories, matching games, and freehand drawing on a tablet. It builds into a plain **static site** (`dist/`) so any parent can host it for free with zero backend.

**Live Public App:** `navichaaru.github.io/Edu-Help/`

## What's Inside

- **Letters (A–Z) + Game:** Large, colorful letters paired with friendly illustrations and example words. Switch to **Play Game** for a gentle 3-choice letter discovery game.
- **Numbers (1–10) + Game:** Clear numbers paired with countable groups of objects (like 3 stars), plus a counting **Play Game** mode.
- **Shapes (12 Shapes) + Drag & Drop Game:** Twelve shapes (Circle, Square, Triangle, Star, Heart, Rectangle, Oval, Diamond, Crescent, Pentagon, Hexagon, Semicircle) with everyday examples, plus a drag-and-drop shape sorter game (with tap-to-place fallback).
- **Animals, Vehicles, Birds, Fruits & Vegetables + Games:** Five picture-first discovery modules (8 items each) with spoken names and playful 3-choice **Play Game** modes.
- **Match Lines (Cross-Matching Game):** Draw lines with a finger, stylus, or mouse to connect matching **Pictures**, **Letters**, **Shapes**, or **Numbers** (also supports tap-left, tap-right).
- **Free Draw:** Touch- and stylus-friendly drawing board with 9 large color swatches, 3 brush sizes, an eraser, and a confirmation-protected **Clear** button. Drawings save locally on the device (`localStorage`) and can be erased anytime.
- **Parent & Audio Controls:** Always-visible **Home**, **Music On/Off**, **Sound**, **Volume** (natural voice selector + separate voice and light background music volume sliders), and **Reset** buttons. No timers, scores, ads, or distracting effects.

## Privacy First

- **Zero data collection:** No accounts, analytics, cookies, or third-party scripts.
- **100% static & offline-friendly:** All illustrations are bundled inline SVGs, background music is synthesized locally via Web Audio, and drawing progress and audio preferences stay locally on the tablet in `localStorage`.
- **Graceful audio:** Automatically prefers natural/enhanced browser Speech Synthesis voices (`window.speechSynthesis`) and soft Web Audio chimes, while remaining completely usable when muted or if speech synthesis is unavailable.

## Live Deployment (GitHub Pages)

- **Public URL:** `navichaaru.github.io/Edu-Help/`
- **Git Remote (SSH):** `git@github.com:navichaaru/Edu-Help.git`
- **How updates deploy:** Every `git push` to the `main` branch automatically triggers the GitHub Actions workflow at `.github/workflows/deploy.yml`, which runs `npm ci && npm run build` and publishes `dist/` to GitHub Pages (usually takes ~1 minute).
- **Manual re-deploy:** Open the repository's **Actions** tab → **Deploy edu-help to GitHub Pages** → **Run workflow**.

### How to Turn Off / Unpublish the Public Site

If you ever want to take the public website offline:

1. **Unpublish the live URL immediately:**
   - Open your `Edu-Help` repository on GitHub → **Settings → Pages**.
   - Click the **`⋮`** (three dots) button next to *"Your site is live at..."* and select **Unpublish site**.
2. **Stop future automatic deployments:**
   - Go to the **Actions** tab → click **Deploy edu-help to GitHub Pages** in the left sidebar.
   - Click the **`⋮`** menu at the top right and select **Disable workflow**.
3. **Optional — Hide the source code too:**
   - Go to **Settings → General**, scroll to **Danger Zone**, and click **Change repository visibility → Make private**. *(On GitHub Free, making a repo private also disables GitHub Pages.)*

To turn it back on later, re-enable the workflow in the **Actions** tab, set **Settings → Pages → Source** to **GitHub Actions**, and run the workflow.

## Project Structure

```text
Edu-Help/
├── .github/workflows/
│   └── deploy.yml               # Auto-builds and deploys to GitHub Pages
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
        │   ├── AudioSettingsPopover.jsx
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

Requires Node.js (v18+).

```bash
npm install
npm run dev
```

To test on a tablet on the same Wi-Fi network:

```bash
npm run dev -- --host
```

## Build & Other Static Hosts

Build the production static site into `dist/`:

```bash
npm run build
```

Because `vite.config.js` sets `base: "./"`, the `dist/` folder also works on any other static host (such as Netlify, Vercel, or Cloudflare Pages).

## Tip for Tablets (App-Like Mode)

Open `navichaaru.github.io/Edu-Help/` on a tablet:
- **iPad (Safari):** Tap **Share** → **Add to Home Screen**.
- **Android Tablet (Chrome):** Tap menu (`⋮`) → **Add to Home screen** / **Install app**.
