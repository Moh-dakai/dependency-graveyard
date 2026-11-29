# Kiroween demo video - script (target 2:30, hard limit 3:00)

Record with Win+Alt+R (Xbox Game Bar) or OBS. Clipchamp (built into Windows) for trimming + captions.
Browser at 110% zoom, close other tabs, no copyrighted music. Upload to YouTube as **Public**.

| Time | Show on screen | Say (roughly) |
|---|---|---|
| 0:00-0:15 | Live site, moon + fog | "Every project carries dependencies that died years ago. Dependency Graveyard shows you which ones are haunting your package.json." |
| 0:15-0:45 | Click **Try a haunted sample**. Progress bar, tombstones rise | "Paste a package.json. Each dependency is checked against the live npm registry: dead means deprecated or two years without a release, sickly is one to two years. The dead come first, with a ghost orb." |
| 0:45-1:10 | Hover a dead stone (`request`), click **Resurrect ✦** | "Resurrect shows the deprecation notice, a maintained alternative (request to undici or fetch) and real weekly downloads: millions of projects still install it." |
| 1:10-1:25 | Click **Export obituary report**, open the .md | "Export a shareable obituary report for your team or a PR." |
| 1:25-1:35 | Paste your own real package.json (any project) | "It works on real projects, and only package names leave the browser." |
| 1:35-2:30 | VS Code/explorer: `.kiro/steering`, `.kiro/specs/graveyard/requirements.md` (scroll R5), `tasks.md`, `.kiro/hooks`, then terminal running `node --test` (19 pass) | "We built it with Kiro CLI. Steering docs set the rules: zero dependencies, accessibility, privacy. Kiro turned a one-paragraph idea into requirements, a design and tasks, checked the npm API live, then implemented and tested it. Hooks run the tests on save and keep the README in sync with the spec. Property-based tests check the spec's rules on 500 random cases each." |
| 2:30-2:45 | Back to graveyard | "Dependency Graveyard: let your dead dependencies rest in peace. Open source, MIT, link below." |

Tip: record the screen in 2-3 short takes and join them in Clipchamp, which is easier than one perfect take. Turn on auto-captions.
