---
name: design-mastery-path
description: Design a deep mastery learning path from a complete source inventory. Use when Codex needs chapters, lessons, prerequisite bridges, quizzes, spaced review, simulations, transfer tasks, or source coverage mapping for a generated course.
---

# Design Mastery Path

Design for understanding, not recognition.

## Path Rules

1. Start with transfer outcomes: what the learner can explain or do with the source after the course.
2. Group source inventory items into chapters. Every chapter must contain multiple pages/slides, not one crowded screen.
3. Add prerequisite bridges before hard items, especially formulas, diagrams and dense terminology.
4. Use worked examples before independent problems when procedures or formulas appear.
5. Interleave similar concepts so the learner compares, not pattern-matches.
6. Add retrieval before explanation where reasonable: prediction, recall, misconception check or missing step.
7. Schedule spaced review after errors and later retrieval after success.
8. End chapters with transfer tasks that use the idea in a new example.

## Required Activity Mix

Every normal course must include at least six activity types:

- yes/no or true/false misconception check;
- 4-option multiple choice with plausible distractors;
- matching;
- ordering/sorting;
- self-explanation;
- worked example or missing-step task;
- one meaningful direct-manipulation simulation;
- final transfer challenge.

## Course Data Contract

Course data must include `chapters`, where each chapter has `id`, `title` and at least two `pages` referencing activity IDs. Each activity must include `id`, `type`, `title`, `objective`, `minutes`, `competencyId`, `bloomLevel`, `priorKnowledge`, `transferPrompt`, `sourceRefs`, prompt/content fields and feedback.

Read `references/learning-science.md` for the method checklist.
