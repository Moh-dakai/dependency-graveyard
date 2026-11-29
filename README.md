# Dependency Graveyard (Kiroween 2026 - Costume Contest)

Paste a `package.json` and walk through a haunted graveyard where every dependency is a tombstone: **dead** (deprecated or 2+ years without a release), **sickly** (1-2 years) or **alive**. Dead ones glow with a ghost orb and come first, so you see what to replace.

**Live demo:** https://moh-dakai.github.io/dependency-graveyard/ · **Video:** https://youtu.be/M9N41phBXaE

## Features
- **Graveyard audit:** every dependency and devDependency is checked against the public npm registry and rendered as a tombstone with status, epitaph and the real reason (age or deprecation message).
- **Resurrection Guide:** dead and sickly stones get a "Resurrect ✦" button showing the deprecation notice, a suggested maintained alternative (e.g. `request` → undici/fetch, `moment` → dayjs/date-fns) and last week's download count.
- **Obituary report:** export the whole audit as a Markdown file to share with your team or attach to a PR.
- **Accessible haunting:** reduced-motion support, `aria-live` results, keyboard-reachable panels.

## Run & test
- Open `index.html` (no build, no dependencies).
- `node --test` runs 19 tests: 14 example tests and 5 property-based tests (500 random cases each; replay with `PBT_SEED=<n>`).

## Privacy & limits
- Your `package.json` stays in the browser. Only package names go to `registry.npmjs.org` and `api.npmjs.org`.
- A quiet package may simply be finished. Classification uses release age and deprecation only, so verify before replacing anything.

## How we used Kiro
> Draft from `KIRO-NOTES.md`. Lines marked [you] must be completed from the team's real experience before submitting.

**Steering.** We started with one steering file (`product.md`). Kiro read the codebase and generated `tech.md` and `structure.md`: runtime rules, file boundaries, test conventions (inject a fixed `now`, `node:test` only) and the zero-build rule. After that, Kiro's output followed the rules without reminders. The new feature added no dependencies, its tests used a fixed clock, and it added ARIA attributes on its own. The steering files also worked as a review checklist: reading them back against the code showed that `buildReport` had drifted into the DOM layer, so we moved it into `classify.js`, where it is now property-tested. The Kiro session log shows the steering docs being injected into every turn automatically (`steering_inclusion` events), which is why we never had to repeat the rules in prompts.

**Which Kiro.** We built with **Kiro CLI** (the v3 agent, model "Auto", autopilot on) in a terminal, in one session titled "Build Resurrection Guide spec". We used `/spec` for the feature, and **live steering**: we sent a new instruction while the agent was still working, and it adjusted mid-run without restarting.

**Spec-driven development.** The Resurrection Guide started as one paragraph passed to `/spec`. Kiro produced EARS-style requirements (R5, R6), a design that pinned down the downloads API response shape, error behaviour ("Download count unavailable", never throw), caching and accessibility, and then a task list. Kiro then implemented the tasks and ran `node --test` itself three times along the way. We approved the spec as generated. Its value showed up in review: because the spec stated the expected behaviour precisely, the two problems we later found (a duplicate click handler, and logic placed in the DOM layer) were easy to identify as deviations from the spec and steering, not matters of taste. With vibe coding there is no written contract to check against.

**Property-based testing.** Requirement R2 states a property: an older release is never healthier. We turned the spec's properties into `pbt.test.js`, which uses a seeded generator with 500 random cases per property. The properties: deprecated is never healthier than non-deprecated, age is monotonic, classify always returns a valid status, the report contains every package exactly once with correct counts, and parsing never returns invalid names. On failure the test prints the seed and the counterexample.

**Agent hooks.** `test-on-save` runs the suite whenever logic or tests are saved and checks that the spec still matches. `spec-sync-readme` keeps this README's feature list in line with the implemented requirements.

**Live API verification (web fetch).** Before writing the design, Kiro used its built-in web fetch tool to call the real npm downloads API four times: `moment`, `request`, a package that does not exist, and a non-existent scoped package (`@scope%2Fname`). That is how the design records the exact response shape and the 404 behaviour, and why the code returns "Download count unavailable" instead of throwing. We had asked for a fetch MCP server, but Kiro's built-in tool covered the need, so no MCP server was added.

**AI tools declaration.** The initial version and the `.kiro` scaffold were drafted with Claude Code. The steering docs `tech.md`/`structure.md`, the R5/R6 spec and the Resurrection Guide/export implementation were produced in Kiro. A Claude Code review then fixed one bug (a duplicate click handler after re-scanning), and the property-based tests and the second hook were written with Claude Code. The demo video was assembled with a script using Windows text-to-speech.

## License
MIT
