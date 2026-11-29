# Kiro build log

Who did what, so the write-up stays honest. Items marked **[you]** need a line or two from your own memory of the Kiro session.

## 1. Starting point (Claude Code, before Kiro)
- `classify.js`, `index.html`, `test.js` (9 tests) and a first `.kiro` folder: one spec (R1-R4), `steering/product.md`, `hooks/test-on-save.json`.

## 2. Steering (Kiro)
- Kiro read the codebase and generated `steering/tech.md` and `steering/structure.md`, and rewrote `product.md` (classification table, tone, privacy, accessibility, zero-build rule).
- Visible effect: later Kiro output followed these rules. The new feature added no dependencies, used `node:test` only, injected a fixed `now` in tests, and added `aria-expanded` / `role="region"` without being asked twice.
- **[you]** Did Kiro's answers change noticeably after the steering docs existed? One example.

## 3. Spec-driven feature: Resurrection Guide + Obituary export (Kiro)
- Kiro turned a one-paragraph prompt into requirements R5/R6 (EARS-style WHEN/THEN), a design (API endpoint, response shape, a11y, caching via `data-downloads`), and tasks 5-11.
- The design records the npm downloads API response "confirmed via live API call" (`{"downloads":..., "start":..., "end":..., "package":...}`).
- Kiro implemented tasks 5-10: `ALTERNATIVES` + `alternative()` with 5 tests, `fetchDownloads()`, the Resurrect panel, styling, `buildReport()`, and the export button.
- **[you]** What did you edit in requirements/design/tasks before approving? (Even small edits count.)
- **[you]** Spec vs vibe coding: how did it feel to approve requirements first?

## 4. Review findings (Claude Code reviewing Kiro's output)
- Bug: the Resurrect click listener was added inside `run()`, so after a second scan each click toggled twice and the panel never opened. Fixed by registering the listener once.
- Drift from steering: `buildReport` sat in `index.html` although `structure.md`/`tech.md` say logic belongs in `classify.js`. Moved it so it can be tested.
- Lesson: steering docs also work as a review checklist. The drift was found by reading Kiro's own rules back against its code.

## 5. Property-based tests (written with Claude Code, following the spec's property)
- `pbt.test.js`: seeded generator, 500 random cases per property, prints the seed + counterexample on failure. Properties:
  1. deprecated is never healthier than not-deprecated,
  2. classification is monotonic in age,
  3. classify always returns a known status and a reason,
  4. the obituary report contains every package exactly once, with correct counts,
  5. parsing never returns >60 or invalid names.
- R2 in the spec already stated the monotonic property. PBT turns spec properties into executable checks, which example tests can't do.

## 6. Hooks
- `test-on-save.json`: runs `node --test` when logic or tests are saved (now also watches `pbt.test.js`).
- `spec-sync-readme.json` (added with Claude Code): when a spec changes, the agent checks that the README feature list matches implemented requirements.
- **[you]** Open Kiro, confirm both hooks appear under Agent Hooks, save `.kiro/specs/graveyard/requirements.md` once, and note what the hook did.

## 7. MCP
- **[you]** Did you add the fetch MCP server in Kiro? If yes, it's probably how the downloads API shape got "confirmed via live API call". Write one line. If not, leave MCP out of the write-up.

## Facts from the Kiro CLI session log (~/.kiro/sessions, 2026-11-29 10:25-10:40 UTC)
- Tool: Kiro CLI, v3 agent, model Auto, autopilot on, spec workflow "quick". Session: "Build Resurrection Guide spec".
- Steering docs were auto-injected each turn (3 steering_inclusion events).
- Used `/spec` for the feature, plus live steering (a message sent mid-run).
- Kiro's built-in web_fetch was used 4 times on api.npmjs.org (moment, request, a missing package, a missing scoped package). No MCP server was added.
- Kiro ran `node --test` 3 times itself. 38 tool calls in total (read_file, fs_write, str_replace, execute_pwsh, web_fetch).
- The spec was approved as generated (no manual edits in the log).
