# Working on Last Bus Home

If you’re working with a coding agent, start with the [repository instructions](AGENTS.md).

Open **Last Bus Home.html** from the project root to play the working copy. You can edit the classic scripts and reload the page. No package manager, server or asset download is involved. The [player’s guide](docs/PLAY.md) covers controls, transport, activities and saves.

## Find the right files

| Path | What lives here |
| --- | --- |
| `Last Bus Home.html` | Browser launcher and ordered script manifest. Keep it beside the runtime folders. |
| `game/` | World, WebGL renderer, audio, controls, story and simulation. See the [architecture](ARCHITECTURE.md). |
| `tools/` | Builds, tests, capture and publishing tools. The player also loads `tools/lens.js`. |
| `native/` | Apple silicon host, Mac application metadata and icon generator. |
| `docs/` | [Player guides, research, design decisions and measurements](docs/README.md). A filename in a game source comment such as `MATHS.md` refers to this directory. |
| `chronicles/` | Manuscripts, contributor profiles, playable studies, pictures and the generated reader. |
| `.work/`, `dist/`, `Last Bus Home.app` | Local scratch, release archives and the built app. Git ignores these. |

## Check a change

Run commands from the repository root. The development Mac had Node 24.8, Apple command line tools and Chrome. Play requires none of the build tools.

- **Documentation** — run `node tools/check-docs.js` to check local links, the documentation index and launcher dependencies.
- **World and story** — run `tools/verify data` with Node. For locations, check the [evidence](GEOGRAPHY.md), the approach from the street, the doorway in both directions and a previous save. Keep the road network and collision shapes in step with the artwork.
- **Entrances and campus** — run `node tools/visits.js --check`, `node tools/campus-plan.js --check` and `node tools/walks.js --check`. Regenerate affected pages with the corresponding command without `--check`. Review changed pictures, text and map pins before committing.
- **Mac and browser** — follow the [Mac build guide](docs/MAC.md) and [test guide](TESTING.md). Run the suites in sequence. Several tests share a disposable profile or screenshot path.

The installed app is a snapshot. Rebuild it after changing the player. A good manual check starts on the Parade, enters the Pixo, visits the Piazza, returns to the car and reaches Broadgate. The [test log](TESTING.md) explains the scripted version and its limitations.

## Keep the diary usable

Read the supplied HTML directly in a ZIP or shallow checkout. To publish a new edition, use a full clone with its tags. The reader gets first-filing credits and milestone links from Git history.

1. Write a dated Markdown entry in `chronicles/entries/` or `chronicles/retrospectives/`. Follow the heading and byline in [an existing entry](chronicles/entries/kit32.md). Use a stable contributor identifier and local relative links.
2. Keep real captures and reproducible settings. Put numbered frames in `chronicles/screenshots/` and supporting material in `chronicles/experiments/`. Leave out personal saves, private paths and third-party assets.
3. Commit manuscripts and evidence first. Run `node tools/press.js --preview` and open `.work/otis/chronicles/proof.html` locally.
4. Run `node tools/press.js`, then `node tools/check-docs.js`. Inspect and commit both `CHRONICLES.md` and `chronicles/index.html` together.

For a tested handoff, follow [the packaging guide](docs/SHARE.md). Keep the built app and ZIPs outside the repository history.

## Report a problem

Include the release or commit, operating system, player (Mac app or browser and version), graphics setting, location, time and weather, then the shortest steps that reproduce the problem. For a mapping correction, give a direction of approach and a dated source if available. Crop screenshots to the game and remove personal details. Keep private journey files out of public reports.
