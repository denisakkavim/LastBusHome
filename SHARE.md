# Sharing Last Bus Home

The game and illustrated journal open offline. Choose an archive in `dist/` and send the ZIP intact. Extract it before opening the game. Each name includes the version from the signed Mac app.

| Edition | Contents | How to start |
| --- | --- | --- |
| Mac | Apple silicon app, local ad hoc signature, macOS 13 or newer | Double-click **Last Bus Home.app**. |
| Browser | Portable launch page, scripts and styles | Open **Last Bus Home.html** with WebGL 2 enabled. Keep the game and tools folders beside it. |
| Studio | Both players, illustrated diary, source, tests and project notes | Open either game or **chronicles/index.html**. Read **README.md** for development. |

The Mac app has no Developer ID or Apple notarisation. A receiving Mac may decline to open a copied app. Use the Browser or Studio edition in that case. No security settings need to change. Your saves, settings and in-game photographs stay in your local WebKit or browser data. A recipient gets a fresh game. Moving a launch page or app can change which saves it sees.

## Preparing the three editions

The release tool runs in a local Git checkout on macOS with Node and the Mac command line tools already present. Play requires no developer tools. Choose a numeric version when building the app. After testing the game and regenerating the diary, commit the release files before packaging. The tool uses that exact commit, even if the working tree has moved on.

```sh
tools/build-app 1.0
tools/verify
node tools/press.js
# Review and commit the intended game, journal and source changes in Git.
tools/package
```

The tool takes the root Markdown guides, campus comparison, launcher, .gitignore, game, native, tools and chronicles from `git archive` at HEAD. It checks the app signature and compares the paths and bytes of the runtime files with that snapshot. A missing, changed or extra script stops the handoff. Rebuild the app and check that the matching source is committed. The signature alone cannot establish which revision produced the native executable.

Every ZIP is unpacked into a separate scratch directory inside `.work/`. Only after the extracted inventories, file checksums, executable bits and app signatures pass does the tool place the archives in `dist/`. Repeating a version refreshes that version’s outputs. The checksums are for detecting transfer errors. To compare all three downloaded archives against their list, run this in the folder that contains them, substituting the version you received.

```sh
shasum -a 256 -c 'Last Bus Home 1.0 - SHA256.txt'
```

If the current branch has advanced since testing, run `tools/package v1.2` with the appropriate annotated release tag. The app version and every launch file must still match that snapshot.

Nothing is published. The Studio archive includes release source and the full recorded diary. Its START HERE file names the original source revision. The Git repository, scratch files, local settings and earlier app snapshots stay behind. A recipient can rebuild from the extracted source using [MAC.md](MAC.md). To package their own changes, they need a Git checkout with their own committed source.

A person who wants to carry on from their own game can export a [journey file](PORTABLE.md) in Settings. The three archives leave personal saves and photos on the original device.
