# Last Bus Home

This guide applies throughout the repository. The game and the illustrated developer’s diary are both deliverables. Preserve the feeling of a student’s commute from Leamington Spa through Warwickshire to the University of Warwick and Coventry in autumn 2018.

## Start here

- Check `git status -sb` and read the relevant sections of [CONTRIBUTING.md](CONTRIBUTING.md), [ARCHITECTURE.md](ARCHITECTURE.md) and the [field guide](docs/README.md). For controls and expected behaviour, see [PLAY.md](docs/PLAY.md).
- Run commands from the repository root. Open `Last Bus Home.html` directly to play the working tree. The installed Mac app and the public website can both be older than your checkout.
- Use the tools already available. Keep the game playable offline by double-click, with no installation, package manager, network dependency, API key or paid service. Use original or explicitly authorised assets. Respect the [licences](LICENSE.md).
- Keep scratch data in `.work/`. Leave existing edits intact. If several agents are active, agree on file ownership and have one integrator manage shared files, Git operations and generated outputs.

## Preserve the runtime contracts

- [Last Bus Home.html](Last%20Bus%20Home.html) is the ordered manifest for classic scripts and styles. Keep literal double-quoted paths. The tests, Mac builder and packager inspect them. The player also ships `tools/lens.js`.
- `tools/test-world.js` loads scripts preceding `game/core.js` under Node. Keep top-level DOM, audio and WebGL initialisation out of those files. Load browser integrations after core and before `game.start()`. Keep native bridges optional.
- Reuse gameplay actions across input methods. Check title, panel, focus and held-input behaviour. Preserve keyboard, mouse, Mac capture, both camera views, story and free roam. Test changes in the player, including at least one transition between systems.
- Keep existing journeys loadable. Give new fields defaults, migrate renamed destinations and check Continue and journey import. Use isolated test profiles or test mode, never a player’s live save. See [PORTABLE.md](docs/PORTABLE.md).
- Keep the setting recognisable. Record sources, approximations and period exceptions in [GEOGRAPHY.md](GEOGRAPHY.md) or the relevant place guide. Keep fictional characters distinct from real individuals, especially around sensitive events.
- X points east, Z south and Y up. Roads connect at shared vertices. Keep geometry, collision, routing, door pins and both approaches to a threshold consistent. Seed procedural variants and register solids once, outside draw callbacks.

## Verify the change

Choose checks by scope. Run suites sequentially because profiles and capture paths are shared. See [TESTING.md](TESTING.md) for prerequisites and coverage.

| Change | Checks |
| --- | --- |
| Any | Review the diff, run `git diff --check` and report checks run, failures and untested platforms. |
| Documentation, diary or launcher | `node tools/check-docs.js`. Add new guides to [docs/README.md](docs/README.md). |
| World or simulation | `tools/verify data` plus a focused regression for the changed behaviour. |
| Places, stops or entrances | `node tools/visits.js --check`, `node tools/campus-plan.js --check`, `node tools/walks.js --check`. Regenerate affected outputs without `--check` and review the diff. |
| Gameplay or rendering | `tools/shoot smoke smoke` for a quick Chrome journey. `tools/ci-check` runs the guide, data and Chrome checks. Add focused scenarios to `tools/lens.js` and require their results in the relevant runners. Inspect visual changes at repeatable viewpoints. |
| Mac or cross-host integration | Rebuild with `tools/build-app` before `tools/verify`. Run `tools/verify browser` separately. The full browser suite also uses native WebKit. See [MAC.md](docs/MAC.md). |
| Distribution or website | `tools/package --check` uses committed files and a matching signed app. For Pages, use `tools/build-site.js` with the extracted release, then `node tools/check-site.js` as described in [SHARE.md](docs/SHARE.md). |

Distinguish desktop viewport checks, automated input, software rendering and real-device play. Report performance only with measurements and the hardware, preset and scene used.

## Record and ship

- Write significant discoveries, failures and milestones as dated first-person manuscripts in `chronicles/entries/` or `chronicles/retrospectives/`. Follow [an existing byline](chronicles/entries/kit38.md). Use stable contributor names and genuine evidence. Keep private paths, credentials and personal saves out of captures and commits.
- Commit the manuscripts and evidence first. From a full checkout with the historical tags, use `node tools/press.js --preview` to inspect the proof. Run `node tools/press.js` and `node tools/check-docs.js`, then commit `CHRONICLES.md` and `chronicles/index.html` together. Never hand-edit the generated indexes. If history is incomplete, preserve the published edition and use preview only.
- Make focused local commits. Use a feature branch and pull request for contributions. Respect `.github/CODEOWNERS` and required checks. Only push, publish or create a release tag when the owner authorises it. Preserve history and existing tags. Keep `dist/`, app bundles and local profiles out of Git.
- Pushing a new `vMAJOR.MINOR` or `vMAJOR.MINOR.PATCH` tag triggers the [release workflow](.github/workflows/game.yml). The Pages workflow builds from `site/` and the diary on main, with the latest published Browser ZIP. A gameplay commit on main alone does not update the public player. Site or diary index changes can trigger a public deployment.
