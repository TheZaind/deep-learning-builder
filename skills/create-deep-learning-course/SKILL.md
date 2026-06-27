---
name: create-deep-learning-course
description: Create a complete deep interactive learning course from a PDF, text file, document, notes, or topic. Use when the user asks to turn source material into a Duolingo-like course, mastery path, quiz app, simulation-based lesson, or complete HTML/CSS/JS learning platform that preserves all source knowledge.
---

# Create Deep Learning Course

Deliver a runnable course project, not a summary.

## Workflow

1. Inspect every supplied source before planning. For PDFs/documents, extract text and note unreadable pages, image-only regions, diagrams, formulas, tables and missing context.
2. Build a source inventory before writing lessons. Include every extractable claim, definition, formula, example, diagram, process, exception and edge case.
3. If the inventory has formulas, dense terms, diagrams, assumed prerequisites or advanced concepts, ask targeted learner-level questions first. Default to beginner-friendly prerequisite teaching if the user does not answer.
4. State the course contract: learner level, source policy, outcomes, chapters, prerequisite support, activity mix, simulation targets and output folder.
5. Use `$design-mastery-path` to turn the inventory into chapters, lessons, retrieval practice, spaced review and transfer tasks.
6. Use `$build-duo-style-learning-ui` to create the standalone app.
7. Use `$verify-deep-learning-course` and repair concrete failures. Stop after three repair rounds and report any remaining source gaps.

## Non-Negotiables

- Preserve source knowledge. Every inventory item must be taught, practiced, visualized, assessed or explicitly listed as unreadable/uncertain.
- Generate `SOURCE_COVERAGE.md` with source item IDs, source locations and course references.
- Keep enrichment clearly labeled. Never blend external facts into source-faithful material without saying so.
- Use original branding and mascot `Mika`; do not copy Duolingo or Brilliant characters, layouts, logos or exact color systems.
- Prefer interaction over passive slides. Nearly every lesson should make the learner retrieve, predict, manipulate, explain, compare or transfer.

## Required Output

```text
index.html
styles.css
app.js
course-data.js
SOURCE_COVERAGE.md
GUIDE.md
assets/
```

Read `references/source-inventory.md` when handling documents.
