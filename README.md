# KeyFlow — Typing Speed Test

A fast, keyboard-first typing speed test web application built with **Vite**, **TypeScript**, and **Tailwind CSS v4**.

## Features

- **Test Modes**: Practice with timed tests (`15s`, `30s`, `60s`, `120s`) or fixed word counts (`10`, `25`, `50`, `100`).
- **Word Banks**: Switch between **English**, **Code** (programming keywords), and **Quotes**.
- **Real-Time Metrics**: Live Net WPM, accuracy percentage, countdown timer or word progress, and per-character error highlighting.
- **Backspace Correction**: Fix typos in the current word or step back into a previously mistyped word.
- **Results & Speed Curve**: End-of-test summary with Net WPM, Raw WPM, accuracy, character breakdown (correct, incorrect, extra, missed), and an inline SVG WPM-over-time chart.
- **Personal Best Tracking**: Automatically saves your highest WPM in `localStorage`.

## Tech Stack

- [Vite](https://vite.dev/) — Build tool and dev server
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
├── types.ts                 # Shared domain types
├── data/
│   └── words.ts             # Word banks & generator
├── engine/
│   ├── TypingEngine.ts      # State machine, input handling & timer
│   ├── stats.ts             # WPM, accuracy & character stats calculation
│   └── storage.ts           # Personal best persistence (localStorage)
├── ui/
│   ├── shell.ts             # App layout & typed DOM element references
│   ├── controls.ts          # Mode, duration/word count & category controls
│   ├── wordRenderer.ts      # Word/caret rendering & viewport scrolling
│   ├── results.ts           # End-of-test summary view
│   ├── sparkline.ts         # SVG WPM-over-time chart
│   └── html.ts              # HTML escaping & styling helpers
├── main.ts                  # Application entry point & event wiring
└── style.css                # Tailwind CSS & custom animations
```
