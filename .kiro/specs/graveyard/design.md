# Design
- `classify.js`: pure functions `classify`, `parsePackageJson`, `epitaph`. UMD so the same file runs in browser and node tests.
- `index.html`: UI + registry fetch with bounded concurrency (6 parallel requests) so large files do not hammer the registry.
- Registry source: `https://registry.npmjs.org/<name>` -> `dist-tags.latest`, `time[latest]`, `versions[latest].deprecated`.
- Testing: node:test unit tests plus a monotonicity property check over 4000 days of ages (covers R2 property).
- Hosting: static files on GitHub Pages, no backend, no secrets.
