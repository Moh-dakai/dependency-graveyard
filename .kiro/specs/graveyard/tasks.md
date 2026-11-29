# Tasks: Dependency Graveyard

## Completed
- [x] 1. Pure classification + parsing module with tests (R1, R2)
- [x] 2. Registry fetch with bounded concurrency and error → unknown (R2)
- [x] 3. Tombstone UI, sort order, reduced-motion support (R3)
- [x] 4. Privacy note in UI (R4)

## Resurrection Guide (R5)

- [x] 5. Add `ALTERNATIVES` map and `alternative(name)` helper to `classify.js`; add tests in `test.js` covering: known package returns a string, unknown package returns null, case-insensitivity.

- [x] 6. Add `fetchDownloads(name)` to `index.html`: fetches `api.npmjs.org/downloads/point/last-week/<name>`, returns the `downloads` number or `null` on any non-2xx / network error. Scoped packages encoded with `%2F`.

- [x] 7. Render "Resurrect ✦" button on dead/sickly tombstones. On click: toggle `.resurrect-panel`, lazy-fetch downloads (cache result in `data-downloads`), fill deprecation message, alternative, and download count. Use `aria-expanded` on the button and `role="region"` on the panel.

- [x] 8. Style `.resurrect-panel`: dark inset box, readable contrast, no new animation (respects existing `prefers-reduced-motion` rule).

## Export obituary report (R6)

- [x] 9. Add `buildReport(results)` to `index.html`: pure function that takes the results array and returns a Markdown string with header, scan date, summary counts, and one section per package (status emoji, reason, deprecation message if any, alternative if any).

- [x] 10. Add "Export obituary report" button below the summary div. On click: call `buildReport`, create a `Blob('text/markdown')`, trigger download as `obituary-<timestamp>.md` via a temporary `<a>`, revoke the object URL.

## Deploy
- [ ] 11. Deploy to GitHub Pages and record live demo URL in README.
