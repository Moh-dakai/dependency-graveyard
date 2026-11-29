# Requirements: Dependency Graveyard

## Introduction
A static web app that shows a developer which dependencies in a package.json are dead, sickly or alive, presented as a haunted graveyard.

## Requirements

### R1 Input
**User story:** As a developer, I paste a package.json so I can audit it.
- WHEN the pasted text is not valid JSON THEN the app SHALL show "That is not valid JSON." and make no network calls.
- WHEN no dependencies exist THEN the app SHALL show a clear message.
- The app SHALL ignore names that are not valid npm package names and cap at 60 packages.

### R2 Classification
- WHEN the latest version is deprecated THEN status SHALL be dead.
- WHEN the last release is 2+ years old THEN dead; 1-2 years sickly; under 1 year alive.
- WHEN registry data is unavailable THEN status SHALL be unknown with the reason shown.
- Property: for any two packages, the older last-release date SHALL never be classified healthier than the newer (monotonic).

### R3 Presentation
- Each dependency SHALL render as a tombstone with name, status badge, epitaph and the reason.
- Dead and sickly SHALL sort first.
- The UI SHALL respect prefers-reduced-motion.

### R4 Privacy
- The package.json SHALL stay in the browser; only package names are sent to registry.npmjs.org and api.npmjs.org.

### R5 Resurrection Guide
**User story:** As a developer, I want to know what to replace a dead or sickly package with.
- WHEN a tombstone has status dead or sickly THEN it SHALL show a "Resurrect" button.
- WHEN the user clicks "Resurrect" THEN a panel SHALL reveal:
  - The npm deprecation message, if any (already fetched from the registry).
  - A suggested maintained alternative from the curated list below, or nothing if no suggestion exists.
  - The weekly download count fetched from `https://api.npmjs.org/downloads/point/last-week/<name>`.
- WHEN the downloads API returns a non-2xx response or network error THEN the panel SHALL show "Download count unavailable" rather than an error state.
- WHEN the downloads API returns JSON THEN the app SHALL read only the `downloads` field.
- The curated alternatives list (kept in `classify.js`):
  | Package | Suggested alternative |
  |---------|----------------------|
  | request | undici or native fetch |
  | moment | dayjs or date-fns |
  | node-uuid | uuid |
  | left-pad | String.prototype.padStart |
  | bower | npm |
  | underscore | lodash or native ES6+ |
  | q | native Promise |
  | bluebird | native Promise |
  | grunt | npm scripts or vite |
  | gulp | npm scripts or vite |

### R6 Export obituary report
**User story:** As a developer, I want a shareable record of my audit.
- WHEN results are shown THEN an "Export obituary report" button SHALL be visible.
- WHEN clicked THEN the browser SHALL download a `.md` file named `obituary-<timestamp>.md`.
- The report SHALL contain: a header, the scan date, a summary (counts by status), and one section per package with its status, reason, and alternative (if any).
- The report SHALL be generated entirely in the browser with no server call.
