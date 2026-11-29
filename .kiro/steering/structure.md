# Steering: Dependency Graveyard — Structure

## File layout
```
kiroween-2026/
├── index.html          # Entire UI: markup, CSS, and DOM script. No external assets.
├── classify.js         # Pure logic (classify, parsePackageJson, epitaph). No DOM.
├── test.js             # Node built-in test suite for classify.js.
├── README.md           # Public-facing docs + Kiro usage write-up (required for submission).
├── LICENSE             # MIT
└── .kiro/
    ├── steering/
    │   ├── product.md  # What the product does, tone, privacy, and accessibility rules.
    │   ├── tech.md     # Runtime, APIs, CSS conventions, test conventions.
    │   └── structure.md  # This file: layout, boundaries, and change rules.
    ├── hooks/
    │   └── test-on-save.json  # Runs `node --test` automatically on file save.
    └── specs/
        └── graveyard/  # Spec artifacts (requirements, design, tasks) for the feature.
```

## Boundaries — what goes where

| Concern | File | Never put it in |
|---------|------|-----------------|
| Classification logic, age math, epitaph strings, JSON parsing | `classify.js` | `index.html` |
| DOM queries, fetch calls, rendering, event listeners | `index.html` `<script>` block | `classify.js` |
| Tests for any `classify.js` export | `test.js` | `index.html` |
| Styles | `index.html` `<style>` block | Separate `.css` file (would need a build step or extra request) |

## Adding features checklist
1. If the change involves classification logic → edit `classify.js` and add a test in `test.js`.
2. If the change is UI-only → edit `index.html`.
3. If both are touched → keep the logic in `classify.js`, wire it up in `index.html`.
4. No new files unless they are documentation or `.kiro` config.
5. No `package.json`, `node_modules`, or any build artefact should ever be committed.

## What must never change
- The project must remain openable with `open index.html` (no server required).
- `node --test` must remain the only command needed to run the test suite.
- `classify.js` must remain usable in both browser (`window.Classify`) and Node (`require('./classify')`).
