<p align="center">
  <img src="./public/keyflow-logo.png" alt="KeyFlow logo" width="88" />
</p>

<h1 align="center">KeyFlow — Typing Speed Test</h1>

<p align="center">
  A fast, keyboard-first typing speed test web application built with <strong>Vite</strong>, <strong>React</strong>, <strong>TypeScript</strong>, and <strong>Tailwind CSS v4</strong>.
</p>

## Features

- **Test Modes**:
  - **Time**: `15s`, `30s`, `60s`, or `120s` timed tests using a curated 3,000-word bank.
  - **Words**: Fixed `10`, `25`, `50`, or `100` word tests.
  - **Quotes**: `Short`, `Medium`, and `Long` quote modes, lazy-loaded per length for fast initial page loads.
- **Real-Time Metrics**: Live Net WPM, accuracy percentage, countdown timer or word progress, and per-character error highlighting with an aligned blinking caret.
- **Backspace Correction**: Fix typos in the current word or step back into a previously mistyped word.
- **Results & Speed Curve**: End-of-test summary with Net WPM, Raw WPM, accuracy, character breakdown (correct, incorrect, extra, missed), an inline SVG WPM-over-time chart, and both **Repeat Test** (replay the exact same words/quote) and **Next Test** actions.
- **Personal Best & Confetti**: Automatically saves your highest WPM in `localStorage` and celebrates new personal bests with a lightweight canvas confetti burst (respecting `prefers-reduced-motion`).
- **Google Analytics 4**: Optional GA4 integration via `VITE_GA_MEASUREMENT_ID` with separate Development (`debug_mode`) and Production tracking for page views and core typing events (`test_started`, `test_completed`, `test_restarted`, `test_repeated`, `config_changed`, `feedback_opened`).
- **In-App Feedback Modal**: Optional [Tally.so](https://tally.so) centered modal popup triggered from the footer via `VITE_TALLY_FORM_ID`.

## Tech Stack

- [Vite](https://vite.dev/) — Build tool and dev server
- [React](https://react.dev/) — Component-based UI with `useSyncExternalStore`
- [TypeScript](https://www.typescriptlang.org/) — Strict static typing
- [Tailwind CSS v4](https://tailwindcss.com/) — Utility-first styling via `@tailwindcss/vite`

## Getting Started

### Prerequisites

- Node.js 20+ and npm

### Installation & Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

### Environment Variables (Optional)

Copy `.env.example` to `.env.development` (for local dev) and `.env.production` (or configure in your hosting dashboard) to enable Google Analytics 4 and the Tally.so feedback popup:

```env
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_TALLY_FORM_ID=your_tally_form_id
```

Both are optional—if omitted, analytics is disabled and the feedback button is hidden.

### Build & Preview

```bash
# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview
```

## Keyboard Shortcuts

| Key | Action |
| --- | --- |
| `Esc` | Restart the current test |
| `Backspace` | Delete character / step back to a mistyped previous word |
| `Enter` | Start a new test from the results screen |

## Project Structure

```text
src/
├── types.ts                        # Shared domain types
├── data/
│   ├── words.ts                    # Word & lazy-loaded quote bank loader
│   └── banks/
│       ├── words.csv               # 3,000 common English words
│       ├── quotes-short.json       # 500 short quotes (8–20 words)
│       ├── quotes-medium.json      # 500 medium quotes (21–45 words)
│       └── quotes-long.json        # 500 long quotes (46–80 words)
├── engine/
│   ├── TypingEngine.ts             # Framework-agnostic state machine & timer
│   ├── stats.ts                    # WPM, Raw WPM, accuracy & character stats
│   └── storage.ts                  # Personal best persistence (localStorage)
├── hooks/
│   └── useTypingEngine.ts          # React useSyncExternalStore bridge
├── components/
│   ├── Header.tsx                  # Brand header & personal best badge
│   ├── ConfigBar.tsx               # Animated sliding-pill mode & option bar
│   ├── LiveMetrics.tsx             # Live timer/word counter, WPM & accuracy
│   ├── TypingArea.tsx              # Auto-scrolling word viewport, caret & focus overlay
│   ├── ResultsView.tsx             # End-of-test summary, Repeat & Next actions
│   ├── Sparkline.tsx               # Inline SVG WPM-over-time chart
│   └── Footer.tsx                  # Keyboard shortcuts, Tally.so feedback modal & credits
├── utils/
│   ├── analytics.ts                # Dynamic GA4 loader & typed event tracking
│   └── confetti.ts                 # Canvas confetti burst for new personal bests
├── App.tsx                         # Root layout & global keyboard wiring
├── main.tsx                        # React entry point
└── style.css                       # Tailwind CSS & custom animations
public/
├── keyflow-logo.png                # Compressed brand logo
├── favicon.ico / *.png             # Favicons & touch icons
└── site.webmanifest                # Web app manifest
```
