# Steering: Dependency Graveyard
- Zero dependencies, no build step. Plain HTML/CSS/JS so anyone can fork and host it.
- Keep pure logic in `classify.js`; keep DOM code in `index.html`. Every new rule needs a test in `test.js`.
- Tone: spooky but honest. Never claim a package is unsafe, only that it looks unmaintained. Always show the reason.
- Accessibility: respect prefers-reduced-motion, keep contrast readable, use aria-live for results.
- Privacy: never send the user's package.json anywhere; only package names go to registry.npmjs.org.
