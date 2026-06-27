---
name: build-duo-style-learning-ui
description: Build a standalone original Duolingo-like HTML/CSS/JS learning app from a mastery path and course data. Use when Codex needs the actual course UI, starter app files, quizzes, SVG simulations, glossary, progress state, or source coverage artifact.
---

# Build Duo Style Learning UI

Create the course files by copying `assets/course-starter/` and replacing `course-data.js` plus course-specific visuals.

## UI Contract

- Keep the first screen as the dark learning path shell, not a landing page.
- Put the main lesson path in the center. Keep left navigation and right gamification as supporting areas only.
- Open lesson pages/slides from path nodes in a focused lesson dialog. Do not keep a permanent lesson panel beside the path.
- Use original friendly education styling: path nodes, Mika mascot, XP/streak/review, leaderboards, daily quests, light exercise cards and immediate feedback.
- Render chapters as multiple pages/slides with visible page progress. Never compress a full chapter into one screen.
- Include sound feedback for navigation, correct answers and incorrect answers with a visible sound toggle.
- Use SVG diagrams by default.
- Use Mermaid only for flowcharts or concept maps that help understanding.
- Use Three.js only for genuine 3D teaching value such as molecules, anatomy, geometry, physics or spatial systems. If offline/no-network is required, use SVG fallback.
- Store generated bitmap images under `assets/` only when they teach better than SVG or the user asks.
- Support keyboard, visible focus, 390px mobile, desktop side panels and `prefers-reduced-motion`.

## Data Contract

`course-data.js` must assign `window.COURSE_DATA` and include:

- `sourcePolicy`, `mascotName: "Mika"`, `learningScience`, `glossary`, `competencies`, `sourceCoverage`, `chapters`, `sound`, `activities`;
- per-activity `sourceRefs`;
- at least six activity types and one `simulation`.

Run `node scripts/validate-course.mjs <course-folder>` after building.
