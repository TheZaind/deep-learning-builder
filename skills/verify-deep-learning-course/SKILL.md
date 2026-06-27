---
name: verify-deep-learning-course
description: Verify generated deep learning courses for source coverage, required files, course data shape, activity depth, simulations, browser behavior, accessibility basics, persistence, reset/export, and responsive layout.
---

# Verify Deep Learning Course

Run the deterministic validator first:

```bash
node <plugin>/skills/build-duo-style-learning-ui/scripts/validate-course.mjs <course-folder>
```

Then inspect the app in a browser at desktop and phone sizes.

## Check

- Required files exist, including `SOURCE_COVERAGE.md`.
- `course-data.js` has required fields and no uncovered source inventory items.
- Navigation, yes/no, MCQ, matching, ordering, self-explanation, transfer and simulation activities work.
- Glossary opens and closes.
- Progress persists; reset clears it; export produces JSON.
- No horizontal overflow at 390px; focus rings are visible; reduced motion is respected.
- Any unreadable source material is disclosed, not silently skipped.
