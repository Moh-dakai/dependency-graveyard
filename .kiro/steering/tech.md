# Steering: Dependency Graveyard — Tech

## Runtime environment
- Browser: vanilla ES2020+, no modules, no bundler. `classify.js` is loaded via a plain `<script src>` tag.
- Node: `classify.js` is also `require()`-able. It uses the UMD pattern — `module.exports` when `module` exists, otherwise `window.Classify`.
- Tests run with `node --test` (Node built-in test runner, available since Node 18). No test framework dependency.

## `classify.js` — pure logic module
Exports three functions. No I/O, no DOM, no globals except the UMD wrapper.

| Export | Signature | What it does |
|--------|-----------|--------------|
| `classify(meta, now?)` | `{lastPublish, deprecated?, error?}` → `{status, reason, ageYears}` | Core classification. `now` defaults to `Date.now()` and is injectable for deterministic testing. |
| `parsePackageJson(text)` | string → string[] | Parses raw JSON, merges `dependencies` + `devDependencies`, strips invalid names (regex), caps at 60 packages. Throws a user-friendly `Error` on bad JSON or empty deps. |
| `epitaph(name, classification)` | string, `{status}` → string | Returns a one-line flavour string per status. |

**`YEAR` constant**: `365.25 * 86400000` ms — used for all age calculations.

## `index.html` — DOM layer
All DOM code lives here, inline in a `<script>` block at the bottom of the body. It must not contain classification logic.

Key functions:
- `fetchMeta(name)` — fetches `https://registry.npmjs.org/<name>` (scoped packages encoded with `%2F`), extracts `lastPublish`, `deprecated`, and `latest` version. Returns `{error}` on failure, never throws.
- `pool(items, n, fn)` — bounded-concurrency async helper. Currently runs up to **6** concurrent npm fetches.
- `run()` — orchestrates parse → fetch → classify → sort → render. Disables the button and shows a progress bar during execution.

## npm registry API usage
Endpoint: `GET https://registry.npmjs.org/<name>` (public, unauthenticated, CORS-enabled).
Fields read: `dist-tags.latest`, `time[<latest>]` (publish timestamp), `versions[<latest>].deprecated`.
Scoped packages (`@scope/name`) are URL-encoded: `@scope%2Fname`.

## CSS architecture
- Custom properties on `:root` for the colour palette (`--dead`, `--sick`, `--alive`, `--orb`, etc.).
- All animation keyframes (`rise`, `float`, `flicker`, `drift`) must have a `prefers-reduced-motion: reduce` override that sets `animation: none` and `transition: none`.
- Tombstone cards (`.stone`) use CSS Grid (`auto-fill`, `minmax(190px, 1fr)`). No JS layout.

## Testing conventions
- Test file: `test.js`, co-located at the repo root.
- Run: `node --test`
- Every new classification rule or `classify.js` function change needs a corresponding test.
- Tests inject a fixed `now` timestamp (`Date.parse('2026-11-28')`) so results are deterministic.
- Use `node:test` and `node:assert` only — no third-party test libraries.
- Property-based style tests (e.g. "age is monotonic") are welcome alongside example tests.
