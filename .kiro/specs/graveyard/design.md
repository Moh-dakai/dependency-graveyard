# Design: Dependency Graveyard

## Existing architecture (unchanged)
- `classify.js`: pure functions `classify`, `parsePackageJson`, `epitaph`. UMD so the same file runs in browser and Node tests.
- `index.html`: UI + registry fetch with bounded concurrency (6 parallel requests).
- Registry source: `https://registry.npmjs.org/<name>` → `dist-tags.latest`, `time[latest]`, `versions[latest].deprecated`.
- Testing: `node --test` with `node:test` / `node:assert` only.
- Hosting: static files on GitHub Pages, no backend.

---

## R5 — Resurrection Guide

### New export in `classify.js`: `ALTERNATIVES`
A plain object map of package name → suggestion string. Kept in `classify.js` so it is testable independently of the DOM.

```js
const ALTERNATIVES = {
  'request':    'undici or native fetch',
  'moment':     'dayjs or date-fns',
  'node-uuid':  'uuid',
  'left-pad':   'String.prototype.padStart',
  'bower':      'npm',
  'underscore': 'lodash or native ES6+',
  'q':          'native Promise',
  'bluebird':   'native Promise',
  'grunt':      'npm scripts or vite',
  'gulp':       'npm scripts or vite',
};
```

Add a helper `alternative(name)` → string | null that does a case-insensitive lookup.

### Downloads API
Endpoint: `GET https://api.npmjs.org/downloads/point/last-week/<name>`
- Scoped packages encoded as `@scope%2Fname` (same pattern as registry calls).
- Response shape (confirmed via live API call):
  ```json
  {"downloads": 13206421, "start": "2026-11-22", "end": "2026-11-28", "package": "request"}
  ```
  Only the `downloads` field is read.
- Non-2xx (including 404 for unknown packages) → show "Download count unavailable". Never throw.
- Network error → same fallback message.

### UI changes in `index.html`
Each dead/sickly `.stone` card gets a "Resurrect ✦" `<button>` rendered in the card HTML.

Clicking it:
1. Toggles a `.resurrect-panel` `<div>` inside the card (hidden by default via `display:none`).
2. On first open, fires `fetchDownloads(name)` and fills in the count. Subsequent opens reuse the cached value stored as a `data-downloads` attribute on the panel.
3. Panel contents (all escaped):
   - **Deprecated:** `<deprecation message>` (omitted if none)
   - **Alternative:** `<suggestion>` (omitted if none)
   - **Downloads last week:** `<number formatted with toLocaleString()>` or "Download count unavailable"

The panel must be announced to screen readers: add `aria-expanded` on the button and `role="region"` with an `aria-label` on the panel.

### `fetchDownloads(name)` in `index.html`
```
async function fetchDownloads(name) {
  try {
    const r = await fetch('https://api.npmjs.org/downloads/point/last-week/' + name.replace('/', '%2F'));
    if (!r.ok) return null;
    const j = await r.json();
    return typeof j.downloads === 'number' ? j.downloads : null;
  } catch { return null; }
}
```
Returns `null` on any failure; callers render "Download count unavailable" for `null`.

---

## R6 — Export obituary report

### `buildReport(results)` in `index.html`
Pure function (no DOM reads, takes the `results` array) → Markdown string.

Structure:
```
# Dependency Obituary Report
Scanned: <ISO date>
Packages: <n>  Dead: <n>  Sickly: <n>  Alive: <n>  Unknown: <n>

---

## ⚰ <name> — DEAD
**Reason:** No release in 2.3 years
**Deprecated:** use other-package
**Alternative:** undici or native fetch

## 🤒 <name> — SICKLY
...

## ✅ <name> — ALIVE
...
```

### Download trigger
An "Export obituary report" `<button>` appears below the summary counts once results exist. Click handler:
1. Calls `buildReport(results)`.
2. Creates a `Blob` with `type: 'text/markdown'`.
3. Creates a temporary `<a>` with `download="obituary-<Date.now()>.md"` and `.click()`s it.
4. Revokes the object URL immediately after.

No server call. No new files. Pure browser API.
