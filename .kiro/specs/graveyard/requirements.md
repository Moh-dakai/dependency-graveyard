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
- The package.json SHALL stay in the browser; only package names are sent to registry.npmjs.org.
