# Integration checkpoint · 31 December 2026

**Playable baseline** — v0.99 is the last annotated build. The next Mac player and browser share the 1.0 candidate including the Maths Pond change at 833d76f. Save stores are separate. [Run and play](README.md) · [Diary](chronicles/index.html) · [Checks](TESTING.md) · [Transfer](SHARE.md).

The opening drive, nine story scenes, free roam, photographic roll, field recordings, jobs, U1 and 11, trains, minicabs and 69 building entrances are connected. The distances on the regional map are shortened deliberately. The campus uses one projection, anchored on the academic buildings. See the [live campus survey](CAMPUS-PLAN.html). The larger redevelopment of the Union and Cannon Park is in staging.

## How to pick this up

1. Check the normal repository with `git status -sb`, `git log -6 --oneline` and `git describe --tags`. Double-click the app, or use the HTML launcher for unbuilt source. See [the architecture](ARCHITECTURE.md) before changing script order. All development scratch belongs under ignored `.work/`.
2. Run `tools/verify data` after a location change. Inspect the rendered destination in both perspectives. For Warwick, run `node tools/campus-plan.js --check` and regenerate with `node tools/campus-plan.js` if needed. Check any orphaned map pins and the entire journey.
3. Write dated chapters, commit manuscripts, run `node tools/press.js`, and commit the reader and index. Keep the original capture and coordinates with each significant visual change.
4. Build the player with `tools/build-app VERSION`. Run `tools/verify` and `tools/verify browser` in sequence. Check the logs for the first failing step. Use an annotated tag only once the checkpoint is playable. Package matching local sources with `tools/package`.
