# Steering: Dependency Graveyard — Product

## Purpose
A single-page tool: paste a `package.json`, see every dependency classified as **dead**, **sickly**, **alive**, or **unknown**, rendered as haunted tombstones.

## Classification rules (implemented in `classify.js`)
| Status | Condition |
|--------|-----------|
| `dead` | Deprecated flag set, OR no release in ≥ 2 years |
| `sickly` | Last release 1–2 years ago |
| `alive` | Last release < 1 year ago |
| `unknown` | No publish date, or registry fetch error |

Dead packages sort first so they are seen immediately.

## Tone
Spooky but honest. Never claim a package is **unsafe** — only that it **looks unmaintained**. Always show the reason (age in years, or the deprecation message). Epitaphs are flavour text; they do not replace the reason.

## Privacy
The user's `package.json` text never leaves the browser. Only individual package names are sent to `registry.npmjs.org` (via its public REST API). This must be stated in the UI label above the textarea.

## Accessibility
- Respect `prefers-reduced-motion`: all CSS animations and transitions must be disabled under that media query.
- Keep text contrast readable against dark backgrounds (target ≥ 4.5 : 1 for body text).
- Use `aria-live="polite"` on the results section (`#yard`) so screen readers announce updates.
- Use `role="alert"` on the error element (`#err`).

## Limits (always show in footer)
A quiet package may simply be finished, not abandoned. Classification is by release age and deprecation flag only. Tell users to verify before replacing.

## Zero-dependency, no-build rule
No npm packages, no bundler, no transpiler. The project must open correctly with `open index.html`. Tests run with `node --test` using only Node built-ins.
