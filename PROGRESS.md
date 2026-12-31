# Integration checkpoint · 31 December 2026

The Apple silicon app and annotated tag **v0.96** mark the last tested snapshot. Browser development runs directly from the source tree. The two editions share a game and have separate save stores.

South Leamington, the lettings story, cab journeys, local audio and the separate dated Sherbourne episode are integrated. Both story paths, 61 passages, save and Continue, a cab journey, boarding and changing trains, the side episode, photographs and the opening drive ran in the Mac harness. New map edits can move a wall onto an old save. Commit 847ca7e recovers the player on a nearby clear footpath in that case.

## In the cutting room

1. Measure the wider campus against the supplied plan. Finish the rotated Academic Square, both theatres, Library Road and western lake. Recheck stops and old destinations.
2. Run all geometry, input, visual and Mac tests after coordinating the new scripts. Record results and open limitations in TESTING.md and BAR.md.
3. Publish the dated chapter manuscripts with `node tools/press.js`, rebuild the local app, then verify and package from a matching commit. See SHARE.md for transfer instructions.
