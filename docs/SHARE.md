# Sharing Last Bus Home

For **the game and diary together**, send **Last Bus Home 1.8 - Studio.zip** intact. Extract it before opening the game or journal. Both work offline.

If you received Studio, you can pass on the original ZIP. The extracted folder includes the app, browser player, diary and editable project. A Git checkout includes the browser player and diary. The app and `dist/` are local build outputs. Look in `dist/` on the machine that prepared the release for the three separate ZIPs and their checksum list.

| Edition | Contents | How to start |
| --- | --- | --- |
| Mac | Apple silicon app, local ad hoc signature, macOS 13 or newer | Double-click **Last Bus Home.app**. |
| Browser | Portable launch page, scripts and styles | Open **Last Bus Home.html** with WebGL 2 enabled. Keep the game and tools folders beside it. |
| Studio | Both players, illustrated diary, source, tests and project notes | Open the app, **Last Bus Home.html** or **chronicles/index.html**. Read **README.md** for development. |

The Mac app has no Developer ID or Apple notarisation. A receiving Mac may decline to open a copied app. Use the Browser or Studio edition in that case. No security settings need to change. Your saves, settings and in-game photographs stay in your local WebKit or browser data. A recipient gets a fresh game. Moving a launch page or app can change which saves it sees.

## Sharing through GitHub

The repository holds the browser game, editable source, evidence and diary. A visitor can download and extract the source ZIP, then open the local HTML files. A developer who wants to rebuild the illustrated history needs a full clone with tags. When setting up a remote, preserve the original commit history and include the annotated release tags. The diary uses them to credit chapters and display milestones. Keep `.work/`, `dist/`, the app and personal exports out of the Git tree.

For a [GitHub Release](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases), use the tested tag and the matching files from `dist/`. For v1.8 those are the Browser, Mac and Studio ZIPs plus `Last Bus Home 1.8 - SHA256.txt`. The small Browser ZIP is the simplest way to share just the game. The release files have to be attached separately. GitHub’s source archive does not contain the Mac application.

Before publishing, check the bylines, history, place names and photos you want to share. Review reuse terms for the code, writing and artwork separately. The project has no chosen open-source licence. See [GitHub’s licensing guidance](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository). The real places provide a setting for a fictional student story.

## Verify a package without replacing it

With a matching built app in the project root, run `tools/package --check` to assemble, extract and compare all three editions in temporary storage. `tools/package --check v1.8` checks the December tag with its original folder layout. Both commands leave existing archives in `dist/` intact.

## Preparing the three editions

Playing requires no developer tools. To prepare new archives, use a local Git checkout on macOS with Node and the Mac command line tools. The [browser checks](../TESTING.md) use Chrome and a native WebKit comparison on Apple silicon. The example below rebuilds 1.8. **Choose a fresh numeric version for a changed build.** Packaging the same version replaces its ZIPs and checksum list.

```sh
tools/build-app 1.8
tools/verify
tools/verify browser
# Commit the tested source and diary manuscripts before regenerating the indexes.
node tools/press.js
node tools/check-docs.js
# Review and commit the generated indexes and any final guide changes.
tools/package
```

The tool takes the guides, campus comparison, launcher, .gitignore, game, native, tools and chronicles from `git archive` at HEAD. Uncommitted source changes stay behind. It checks the local app signature and compares the paths and bytes of the runtime files with that snapshot. A missing, changed or extra runtime script stops the handoff. Rebuild the app and check that the matching source is committed. The signature alone cannot establish which revision produced the native executable.

Every ZIP is unpacked into a separate scratch directory inside `.work/`. Only after the extracted inventories, file checksums, executable bits and app signatures pass does the tool place the archives in `dist/`. To check for transfer errors when you have **all three ZIPs and the checksum list**, run this in their folder, substituting the version you received.

```sh
shasum -a 256 -c 'Last Bus Home 1.8 - SHA256.txt'
```

If the current branch has advanced since testing, specify the annotated release tag, for example `tools/package v1.8`. The app version and every launch file must still match that snapshot.

Nothing is published. The Studio archive includes release source and the full recorded diary. Its START HERE file names the original source revision. The Git repository, scratch files, local settings and earlier app snapshots stay behind. A recipient can rebuild from the extracted source using [MAC.md](MAC.md). To package their own changes, they need a Git checkout with their own committed source.

A person who wants to carry on from their own game can export a [journey file](PORTABLE.md) in Settings. The three archives leave personal saves and photos on the original device.
