# Devpost submission - copy/paste each field

**Project name:** Dependency Graveyard

**Tagline (elevator pitch):** Paste your package.json and walk through a haunted graveyard of your dead npm dependencies, then resurrect them with maintained alternatives.

**Category:** Costume Contest

**Bonus prizes to tick:** Best Demo is automatic. Tick **Best Student Project** only if every team member can provide a LinkedIn, student email, year/degree and school. Social Blitz and Blog need a post first (see the bottom of this file).

**GitHub repo:** https://github.com/Moh-dakai/dependency-graveyard
**Live app:** https://moh-dakai.github.io/dependency-graveyard/ (no login needed)
**Demo video:** https://youtu.be/M9N41phBXaE

**Built with:** kiro, kiro-cli, javascript, html5, css3, node.js, npm-registry-api, github-pages

---

## About the project (paste into the story / description box)

### Inspiration
Every JavaScript project drags along dependencies that died years ago: deprecated packages, abandoned libraries, things nobody remembers installing. `npm outdated` tells you about versions, not about death. We wanted a tool that makes dead code impossible to ignore, and Kiroween was the perfect excuse to turn it into a graveyard.

### What it does
- Paste a `package.json` (or try the haunted sample). Every dependency is checked live against the public npm registry.
- Each package becomes a tombstone: **dead** (deprecated, or no release in 2+ years), **sickly** (1-2 years) or **alive**. The dead rise first, glowing with a ghost orb, with the real reason shown under each epitaph.
- **Resurrect ✦** on a dead or sickly stone reveals the npm deprecation notice, a maintained alternative (e.g. `request` → undici/native fetch, `moment` → dayjs/date-fns) and last week's real download count.
- **Export obituary report** downloads a Markdown audit to share with the team or attach to a pull request.
- Privacy: the file never leaves the browser. Only package names are sent to npm.
- Accessible haunting: respects reduced-motion, screen-reader announcements, keyboard-reachable panels.

### How we built it
Plain HTML/CSS/JS with zero dependencies and no build step, hosted on GitHub Pages. Pure logic lives in `classify.js` (shared by the browser and the tests). The feature work was done spec-first in **Kiro CLI** (see the Kiro section).

### Challenges
- The npm downloads API returns 404 for unknown packages and needs `%2F` encoding for scoped names. Kiro checked this live before designing the error handling.
- Reviewing Kiro's output turned up a duplicate click handler that broke Resurrect after a second scan, and logic that had drifted into the DOM layer against our own steering rules. Both were fixed, and the logic is now property-tested.
- Making it spooky without hurting usability: animations switch off under `prefers-reduced-motion`, and every epitaph sits next to a plain-language reason.

### Accomplishments
- A polished haunted UI that is also a genuinely useful audit tool.
- 19 tests, including 5 property-based tests that check the spec's rules against 500 random cases each.

### What we learned
Spec-driven development gives you a contract to review against. With steering docs plus EARS requirements, bugs show up as deviations from the spec rather than matters of opinion.

### What's next
A GitHub Action that posts an obituary report on every PR, support for other lockfiles (pnpm/yarn), and a community-maintained alternatives list.

---

## How we used Kiro (paste into the Kiro write-up field)

**Kiro CLI.** We built with Kiro CLI (v3 agent, model Auto, autopilot) in the terminal, in one session titled "Build Resurrection Guide spec".

**Steering docs.** We started with `product.md`. Kiro read the codebase and generated `tech.md` and `structure.md`: zero-dependency/no-build rule, file boundaries, test conventions (inject a fixed `now`, `node:test` only) and accessibility rules. The session log shows Kiro injecting the steering docs into every turn automatically, so the new feature followed the rules without reminders: no new dependencies, deterministic tests, ARIA attributes. The steering docs also became our review checklist. Reading them back against the code showed `buildReport` had drifted into the DOM layer, so we moved it into `classify.js`, where it is now property-tested.

**Spec-driven development.** The Resurrection Guide started as one paragraph passed to `/spec`. Kiro produced EARS-style requirements (R5, R6), a design that fixed the API response shape, error behaviour ("Download count unavailable", never throw), caching and accessibility, then a task list, and implemented the tasks while running `node --test` itself three times. Compared with vibe coding, the written spec made review objective: both problems we found were clear deviations from the spec and steering, not matters of taste.

**Live steering.** We sent Kiro a new instruction while it was still working, and it adjusted mid-run without restarting.

**Live API verification.** Before writing the design, Kiro used its built-in web fetch tool four times against the npm downloads API (`moment`, `request`, a missing package, and a missing scoped package) to confirm the response shape and 404 behaviour. We had planned to add a fetch MCP server, but the built-in tool covered the need, so no MCP server was used.

**Agent hooks.** `test-on-save` runs the suite whenever logic or test files are saved and checks the spec still matches. `spec-sync-readme` keeps the README feature list aligned with implemented requirements whenever a spec changes.

**Property-based testing.** Requirement R2 states a property (an older release is never healthier). We turned the spec's properties into `pbt.test.js`: 5 properties × 500 seeded random cases, printing the seed and counterexample on failure.

**AI tools declaration.** The initial version and the `.kiro` scaffold were drafted with Claude Code. The steering docs `tech.md`/`structure.md`, the R5/R6 spec and the Resurrection Guide/export implementation were produced in Kiro CLI. A Claude Code review fixed one bug and moved the report logic, and the property-based tests and the second hook were written with Claude Code. The demo video was assembled with a script using Windows text-to-speech.

---

## Optional bonus posts (each is a separate prize)
**Social Blitz** (any platform, must START with the hashtag):
```
#KiroweenHackathon26 My favourite thing about Kiro: steering docs. Write your rules once (zero deps, accessibility, privacy) and every change follows them, and they double as a review checklist. Built Dependency Graveyard, a haunted audit of your dead npm deps: https://moh-dakai.github.io/dependency-graveyard/
```
Paste the post URL into the submission.

**Blog** (dev.to / Medium / Hashnode): must say it was written for the Kiroween 2026 hackathon. Ask Claude to draft it from this file.
