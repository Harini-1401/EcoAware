# EcoAware

An interactive, gamified **environmental awareness** web app. Restore an illustrated island, complete eco missions, play mini-games, and learn how to protect the planet.

Built as a **frontend-only** app — React + TypeScript + Vite + Tailwind CSS. No backend, database, auth service, or paid API. All progress is saved locally in the browser.

---

## Tech Stack

- **React 19** + **TypeScript** (strict)
- **Vite 8** (build tool & dev server)
- **Tailwind CSS v4** (`@tailwindcss/vite`, `@theme` design tokens)
- **React Router v7** (client-side routing)
- **lucide-react** icons
- **React Hooks** + **Context API** (single source of truth)
- **LocalStorage** for persistence (with safe handling of corrupted data)
- **Web Audio API** for sound cues (no audio files)

---

## Getting Started

### Prerequisites

- **Node.js 20+** and npm

### Installation

```bash
# 1. Install dependencies
npm install
```

### Run the dev server

```bash
npm run dev
```

Then open the local URL printed in the terminal (usually `http://localhost:5173`).

### Production build

```bash
npm run build
```

Output is written to `dist/`. Preview the production build locally with:

```bash
npm run preview
```

### Other scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Type-check (`tsc -b`) then build for production |
| `npm run preview` | Serve the built `dist/` folder locally |
| `npm run lint` | Lint with oxlint |

---

## Project Structure

```
src/
├── components/
│   ├── common/     # Button, Card, Badge, Modal, ProgressBar, Toast, Icon
│   ├── game/       # IslandArea, EcoWorldMap, MissionCard, sprites, …
│   └── layout/     # Navbar, Footer, PageLayout, Logo, ScrollToTop
├── context/        # GameContext — global state + all game actions
├── data/           # Missions, mini-games, quiz bank, areas, achievements, knowledge
├── games/          # RecyclingRush, EcoQuiz, WaterGuardian
├── hooks/          # useGameState (read-only + derived), useLocalStorage
├── pages/          # Home, EcoWorld, EcoMissions, MiniGames, KnowledgeHub,
│                   # Achievements, MyProgress, Settings, NotFound
├── types/          # All shared TypeScript interfaces
└── utils/          # gameLogic, rewardSystem, storageUtils, sound, dateUtils
```

---

## Feature Checklist

### Navigation & Shell
- [x] Header with logo, 7-item nav, player name, EcoPoints, level badge, settings link
- [x] Consistent footer with quick links and attribution
- [x] 7 sections: Home, EcoWorld, Eco Missions, Mini Games, Knowledge Hub, Achievements, My Progress
- [x] Responsive layout, scroll-to-top on route change, 404 page

### EcoWorld (core feature) — interactive island restoration
- [x] Interactive illustrated island stage (layered inline SVG, not a plain button list)
- [x] **Persistent visual state**: planted trees, cleaned hotspots, protected wildlife, and upgrades stay rendered after reload
- [x] **5 areas**: Main Island, Green Forest, Clean River, Wildlife Sanctuary, Sustainable City
- [x] Only Main Island unlocked initially; other areas unlock via missions / achievements / EcoPoints
- [x] Actions: plant trees (multiple species), clean litter hotspots, protect wildlife, purchase renewable-energy upgrades
- [x] Area restoration progress (%) drives the map's visual health
- [x] Accessible "Restoration tasks" list mirrors on-island hotspots (no feature depends only on SVG clicking)

### Eco Missions
- [x] 25 missions across **5 categories**: Waste Management, Water Conservation, Climate Awareness, Biodiversity, Sustainable Living
- [x] Mission cards with title, description, category, difficulty, time, reward, status, and Start action
- [x] Interactive `MissionPlayer` runs quiz / true-false / ordering steps with explanations
- [x] No duplicate rewards — completed missions award EcoPoints exactly once

### Mini Games (3)
- [x] **Recycling Rush** — drag-and-drop sorting with a click/tap fallback for touch devices, timer, accuracy-scaled reward
- [x] **Eco Quiz Challenge** — shuffled question bank, immediate feedback, explanations, results & best score
- [x] **Water Guardian** — scenario decisions with correct-answer reveal and tips
- [x] Best scores and attempt history tracked per game on the Mini Games page

### Daily Eco Missions
- [x] 3 daily challenges selected deterministically from a pool by local date
- [x] Reward is claimable **once per day** and resets automatically when the local date changes
- [x] No punitive streak loss

### Knowledge Hub
- [x] **8 topics**: Waste Management, Water Conservation, Climate Change, Biodiversity, Renewable Energy, Sustainable Living, Deforestation, Plastic Pollution
- [x] Each topic: summary, why it matters, key facts, real-world examples, actionable tips, sourced citations
- [x] Content aligned with authoritative sources (UNEP, UN-Water, WHO, NASA, IPCC, WWF) — no fabricated statistics

### Achievements & Progression
- [x] **10 achievements** with conditions, icons, and EcoPoint rewards
- [x] **5 levels**: Eco Beginner → Nature Friend → Green Guardian → Earth Protector → Planet Champion
- [x] Achievement evaluation cascades so a reward can trigger a level-up
- [x] Celebration overlay + toasts on achievement unlock / level up

### My Progress
- [x] Dashboard: level progress, available vs lifetime points, missions completed, area restoration, mini-game bests, quiz stats
- [x] Recent activity feed with empty state

### Game Economy
- [x] Lifetime points vs available points distinguished; spent points tracked
- [x] Centralised reward/spend helpers; balances never go negative
- [x] Duplicate rewards prevented for missions, daily challenges, and achievements

### Settings & Profile
- [x] Editable player name
- [x] Toggles for sound, animations, and reduced motion
- [x] Reset progress with confirmation modal
- [x] Settings changes apply immediately (sound/animations/reduced-motion)

### Persistence & Resilience
- [x] LocalStorage autosave with versioned key
- [x] Defensive `sanitizeState` merge guards against corrupted / partial saves
- [x] Loading, empty, and error states across pages

### Accessibility & UX
- [x] Keyboard-friendly controls and visible focus states
- [x] `prefers-reduced-motion` respected plus a manual reduced-motion toggle
- [x] No essential feature depends only on hover or drag (click/tap alternatives provided)
- [x] Rounded cards, soft shadows, smooth transitions, SVG illustrations (no emoji as primary visuals)

---

## Notes

- All data lives in `src/data/` — easy to extend with new missions, quiz questions, knowledge topics, or areas.
- Global state and every action are exposed through `GameContext` (`useGame()` for actions, `useGameState()` for read-only derived state).
- No external services or API keys are required; the app runs entirely in the browser.
