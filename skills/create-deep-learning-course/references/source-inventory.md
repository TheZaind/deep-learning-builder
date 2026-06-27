# Source Inventory

Before lesson design, create a compact inventory:

```text
SRC-001 | type: definition | source: p.1 heading "..." | text: ... | status: extracted
SRC-002 | type: formula | source: p.2 equation | text: ... | prerequisites: algebra symbols
SRC-003 | type: diagram | source: p.3 image | text: unreadable labels | status: uncertain
```

Use these types: claim, definition, formula, example, diagram, table, process, exception, edge-case, prerequisite.

Ask learner-level questions when any item needs prerequisites:

- "The source uses formulas with exponents/logarithms. What math level should I assume?"
- "The source uses dense terms like X and Y. Should I teach these from zero or assume basics?"
- "This diagram seems central but text extraction is weak. Can you provide a clearer image or should I build from visible labels only?"

Default if unanswered: teach prerequisites briefly, then return to the source item.
