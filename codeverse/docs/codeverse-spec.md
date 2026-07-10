# CodeVerse — Technical Specification & Roadmap (v1)

**Status:** Draft for approval — no code written yet
**Stack:** HTML / CSS / vanilla JS (static site), architected for future migration to React + FastAPI + PostgreSQL

---

## 1. Analysis & Suggested Improvements

Your spec is unusually thorough for a "temp name" project — that's good, it means fewer surprises later. A few things worth tightening before we lock the architecture:

### 1.1 Lesson data should be data-driven, not hand-coded HTML per page
With 18+ lessons in Python alone (and "multiple programming languages" as a future goal), hand-writing a full HTML file per lesson will get painful fast, and it breaks your "same layout every time" requirement the moment someone forgets a section.

**Recommendation:** One `lesson.html` template + a JS-rendered content system, where each lesson is a JSON (or JS object) file containing:
```
title, breadcrumb, readingTime, difficulty,
notes, examples[], summary,
quiz[], practiceProblems: { easy[], medium[], challenge[] },
prevLessonId, nextLessonId
```
This gets you:
- Guaranteed consistent layout (render function enforces structure)
- Trivial search (just search the JSON objects)
- Trivial progress tracking (lessons are IDs, not URLs)
- A near-zero-effort migration path to a real backend later (the JSON *is* your future API response shape)

### 1.2 Search needs an index, not a DOM scrape
Instant search across lessons should query the same lesson-data JSON described above, not the rendered page text. Cheap to implement, fast, and works before a lesson page has even been visited.

### 1.3 Progress tracking needs a defined schema now
`localStorage` is fine for v1, but define the schema now so migrating to a real DB later means "sync this object to a table," not "reverse-engineer what we stored."
Suggested shape:
```js
{
  completedLessons: { "python-variables": { completedAt, quizScore } },
  lastVisited: "python-loops",
  streak: 0
}
```

### 1.4 "No online code editor" — worth a light confirmation
Just flagging: this is the single biggest UX lever for a beginner-Python audience (instant feedback beats switching to VS Code). You've explicitly ruled it out for v1, which is a completely reasonable scope decision — just confirming it's intentional so we don't second-guess it mid-build.

### 1.5 Design tokens before components
Given the Apple/Linear/Stripe/Notion inspiration, we should lock a **design token file** (spacing scale, type scale, color palette for light/dark, radius, shadow scale) *before* building the first component. Otherwise "premium feel" drifts page to page.

### 1.6 Accessibility + dark mode interaction
Contrast ratios need to be checked separately for both themes — a common miss is designers nailing contrast in light mode and shipping a dark mode that fails WCAG AA. We'll bake a contrast check into the design-token step.

---

## 2. Software Specification

### 2.1 Core Principles
- **Data-driven lessons** — content lives in structured JS/JSON, template renders it
- **Zero build step for v1** — plain HTML/CSS/JS, no bundler required (keeps "just open index.html" simplicity), but written in a way that drops cleanly into Vite/React later
- **Component-like JS** — reusable render functions (`renderQuiz()`, `renderCard()`, `renderSidebar()`) instead of copy-pasted markup
- **Progressive enhancement** — site is readable/usable even if JS partially fails; interactivity (quizzes, progress) layers on top

### 2.2 Page Inventory
| Page | Type | Notes |
|---|---|---|
| `index.html` | Static | Home |
| `courses.html` | Static | Course catalog (v1: just Python) |
| `course-python.html` | Static + JS render | Sidebar built from lesson-data.js |
| `lesson.html?id=...` | Template + JS render | One file, all lessons |
| `progress.html` | Static + JS render | Reads localStorage |
| `search.html` (or inline overlay) | JS render | Client-side search over lesson data |
| `about.html` | Static | — |

### 2.3 Data Layer (`/data`)
- `lessons/python.js` — array of lesson objects (schema in §1.1)
- `courses.js` — course metadata (id, title, description, icon, lesson list)
- Schema documented in `/data/SCHEMA.md` so future-you (or future backend) has a contract to follow

### 2.4 Theming
- CSS custom properties for all colors/spacing/radii/shadows, defined once in `:root` and `[data-theme="dark"]`
- Toggle writes `data-theme` attribute + persists to `localStorage`
- No FOUC: theme is applied via a tiny inline `<script>` in `<head>` before CSS paints

### 2.5 State Management (v1)
- `localStorage` keys: `codeverse_theme`, `codeverse_progress`
- All reads/writes go through a single `progress.js` module (functions like `markLessonComplete()`, `getProgressSummary()`) — never touched directly elsewhere, so swapping to an API later means changing one file

### 2.6 Migration Path (documented, not built yet)
| v1 (now) | vNext |
|---|---|
| Static HTML + vanilla JS | React (components map ~1:1 from render functions) |
| `data/lessons/*.js` | FastAPI endpoints returning same JSON shape |
| `localStorage` progress | PostgreSQL `user_progress` table, synced via API |
| No auth | Auth layer sits in front of existing progress schema |
| No code editor | Online editor added as a new lesson-page section, doesn't touch layout contract |

---

## 3. Folder Structure

```
codeverse/
├── index.html
├── courses.html
├── course-python.html
├── lesson.html
├── progress.html
├── about.html
│
├── /assets
│   ├── /icons
│   ├── /images
│   └── /fonts
│
├── /css
│   ├── tokens.css          # design tokens: color, spacing, type, radius, shadow (light+dark)
│   ├── base.css            # resets, typography defaults, semantic element styles
│   ├── layout.css          # grid/flex page layout, header, footer, sidebar
│   ├── components.css      # cards, buttons, badges, quiz UI, modals
│   ├── animations.css      # transitions, scroll reveal, hover states
│   └── pages/
│       ├── home.css
│       ├── course.css
│       ├── lesson.css
│       └── progress.css
│
├── /js
│   ├── theme.js            # dark/light toggle + persistence
│   ├── progress.js         # localStorage read/write, single source of truth
│   ├── search.js           # client-side lesson search
│   ├── render/
│   │   ├── renderSidebar.js
│   │   ├── renderLesson.js
│   │   ├── renderQuiz.js
│   │   └── renderCard.js
│   └── pages/
│       ├── home.js
│       ├── course-python.js
│       ├── lesson.js
│       └── progress.js
│
├── /data
│   ├── courses.js
│   ├── SCHEMA.md
│   └── lessons/
│       └── python.js       # array of lesson objects; placeholder content for now
│
└── /docs
    ├── codeverse-spec.md   # this file
    └── roadmap.md
```

---

## 4. Development Roadmap & Milestones

### Milestone 0 — Foundations (design system)
- Design tokens (`tokens.css`): color palette (light + dark), type scale, spacing scale, radius, shadow scale
- Base reset + typography (`base.css`)
- Confirm tokens pass WCAG AA contrast in both themes

### Milestone 1 — Shell & Navigation
- Header, footer, nav (responsive, keyboard-navigable)
- Dark/light toggle (no FOUC, persisted)
- Base page layout grid used by all pages

### Milestone 2 — Home Page
- Hero, "why learn here," features, course preview, testimonials placeholder, footer
- Scroll-reveal animations, hover states

### Milestone 3 — Data Layer
- `SCHEMA.md` finalized
- `data/courses.js` + `data/lessons/python.js` scaffolded with **placeholder** lessons (all 18 topics, empty content)

### Milestone 4 — Courses Page + Python Course Page
- Course catalog grid
- Python course page: sidebar generated from lesson data, progress indicators per lesson (stub until Milestone 6)

### Milestone 5 — Lesson Template (the big one)
- Single `lesson.html` + `renderLesson.js`
- All required sections: breadcrumb, reading time, difficulty, notes, examples, summary, quiz, practice problems (easy/medium/challenge), prev/next
- Quiz component: multiple choice, instant feedback, retry, explanations, score
- This template gets validated against 2–3 real placeholder lessons to make sure the "identical layout" rule holds

### Milestone 6 — Progress System
- `progress.js` module wired to localStorage
- Progress page: completed lessons, quiz scores, overall %, "Continue Learning"
- Sidebar/course page reflect real completion state

### Milestone 7 — Search
- Client-side instant search over lesson data
- Keyboard accessible, works from any page

### Milestone 8 — Polish Pass
- Animation pass (page transitions, card/button micro-interactions) — checked against "no excessive animation"
- Accessibility audit (keyboard traversal, ARIA, contrast)
- Performance pass (unused CSS/JS trim, image optimization)
- Cross-device responsive QA (desktop/tablet/phone)

### Milestone 9 — About Page + Final Integration
- About page
- Full click-through QA across all pages
- `docs/roadmap.md` updated with what shipped vs. deferred

---

## 5. Open Questions Before We Start Building

1. Confirm the lesson-data-driven approach (§1.1) instead of one HTML file per lesson — this is the biggest architectural decision and affects almost everything downstream.
2. Any existing brand assets (logo, font choice, color preference) or should Milestone 0 propose options from scratch?
3. Should the "Continue Learning" button and progress live only on the Progress page, or also surface on Home for a signed-out-feeling "pick up where you left off" moment?

---

**Waiting on your approval (and answers to §5) before writing any code, per your instructions.**
