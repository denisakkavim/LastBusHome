# Sharing Last Bus Home

For **the game and diary together**, share [the Studio ZIP from the latest release](https://github.com/denisakkavim/LastBusHome/releases/latest). Extract it before opening the game or journal. Both work offline. On a phone or tablet, send the [play link](https://denisakkavim.github.io/LastBusHome/play/).

If you received Studio, you can pass on the original ZIP. The extracted folder includes the app, browser player, diary and editable project. A Git checkout includes the browser player and diary. The app and `dist/` are local build outputs. Look in `dist/` on the machine that prepared the release for the three separate ZIPs and their checksum list.

| Edition | Contents | How to start |
| --- | --- | --- |
| Mac | Apple silicon app, local ad hoc signature, macOS 13 or newer | Double-click **Last Bus Home.app**. |
| Browser | Portable launch page, scripts and styles | Open **Last Bus Home.html** with WebGL 2 enabled. Keep the game and tools folders beside it. |
| Studio | Both players, illustrated diary, source, tests and project notes | Open the app, **Last Bus Home.html** or **chronicles/index.html**. Read **README.md** for development. |

The Mac app has no Developer ID or Apple notarisation. A receiving Mac may decline to open a copied app. Use the Browser or Studio edition in that case. No security settings need to change. Your saves, settings and in-game photographs stay in your local WebKit or browser data. A recipient gets a fresh game. Moving a launch page or app can change which saves it sees.

## Sharing through GitHub

The repository holds the browser game, editable source, evidence and diary. A visitor can download and extract the source ZIP, then open the local HTML files. A developer who wants to rebuild the illustrated history needs a full clone with tags. When setting up a remote, preserve the original commit history and include the annotated release tags. The diary uses them to credit chapters and display milestones. Keep `.work/`, `dist/`, the app and personal exports out of the Git tree.

## Automated releases

The [Actions workflow](../.github/workflows/game.yml) runs when GitHub receives a pull request, a push to main or a new numeric version tag. **Run workflow** is a non-publishing rehearsal, even when run from a tag. The workflow must be present in the selected revision.

1. Merge the intended changes into main and wait for the `test`, `mac` and `browser` jobs to pass. Check the native smoke result and try the game on a physical Mac. Review GitHub Actions permissions, runner minutes and storage for your repository. Only allow trusted maintainers to create version tags.
2. Pick a **new** version such as `v1.8.1` or `v1.9`. Use two or three numeric components. Push one tag at a time. The following example publishes a real release once the checks succeed.

```sh
git tag -a v1.8.1 -m 'Last Bus Home 1.8.1'
git push origin refs/tags/v1.8.1
```

3. Inspect the [GitHub Release](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases). Expect `Last-Bus-Home-v1.8.1-Mac.zip`, the corresponding Browser and Studio ZIPs, and `Last-Bus-Home-v1.8.1-SHA256.txt`. Extract one before playing. With all files in one directory, run `shasum -a 256 -c Last-Bus-Home-v1.8.1-SHA256.txt`.

A tag appears immediately in **Tags**. The **Releases** page updates only when the publishing job finishes. Check the [tag run](https://github.com/denisakkavim/LastBusHome/actions/workflows/game.yml) before retrying. A queued Mac job can delay publication. Leave the original tag in place.

Release notes compare the current tag with the highest numeric version already published as a stable release in its ancestry. Drafts, prereleases and unpublished tags are skipped. The notes list up to 40 recent non-merge commits, including direct pushes, and link to the full comparison and the tagged project changelog. With no previous release, only the project changelog is linked. Keep [CHANGELOG.md](../CHANGELOG.md) up to date for players.

The published assets use hyphens so download names match the checksum entries. Local packaging retains the original names with spaces. The existing v1.8 tag predates automation. Preserve it and use a fresh tag for the first automated release.

Build jobs have read-only repository access. Only the tag publishing job receives write access. It uses the automatic GitHub token and GitHub CLI. No personal token or Apple signing credentials are required. The job checks the tag against the tested commit, verifies the three digests and asks GitHub to create a new release. It does not replace an existing release. If a transient failure occurs, inspect Releases for a draft or published copy before rerunning. The transfer artifact expires after one day. Rerun all jobs if it has expired.

Before publishing, check the bylines, history, place names and photos you want to share. Keep [the licence guide](../LICENSE.md) and both licence texts with the game. The Mac app carries them in Contents/Resources. The real places provide a setting for a fictional student story.

## Verify a package without replacing it

With a matching built app in the project root, run `tools/package --check` to assemble, extract and compare all three editions in temporary storage. `tools/package --check v1.8` checks the December tag with its original folder layout. Both commands leave existing archives in `dist/` intact.

## Preparing the three editions

Playing requires no developer tools. To prepare new archives, use a local Git checkout on macOS with Node and the Mac command line tools. The [browser checks](../TESTING.md) use Chrome and a native WebKit comparison on Apple silicon. The example below rebuilds 1.8. **Choose a fresh numeric version for a changed build.** Packaging the same version replaces its ZIPs and checksum list.

```sh
tools/build-app 1.8.1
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
shasum -a 256 -c 'Last Bus Home 1.8.1 - SHA256.txt'
```

If the current branch has advanced since testing, specify the annotated release tag, for example `tools/package v1.8`. The app version and every launch file must still match that snapshot.

Nothing is published. The Studio archive includes release source and the full recorded diary. Its START HERE file names the original source revision. The Git repository, scratch files, local settings and earlier app snapshots stay behind. A recipient can rebuild from the extracted source using [MAC.md](MAC.md). To package their own changes, they need a Git checkout with their own committed source.

A person who wants to carry on from their own game can export a [journey file](PORTABLE.md) in Settings. The three archives leave personal saves and photos on the original device.

## Hosting on GitHub Pages

[Publish Last Bus Home](https://github.com/denisakkavim/LastBusHome/actions/workflows/pages.yml) runs from main after a successful version tag workflow, a site or diary index update, or a manual run. In Settings → Pages, the source is GitHub Actions. A manual run on main republishes the latest stable release without creating a tag. Check the deployment summary for the public URL. A failed deployment leaves the previous site available.

The job verifies the Browser ZIP against its SHA256 list, serves the released player at /LastBusHome/play/ and takes the site and journal from main. Web documentation can therefore advance independently of the player. The uploaded directory excludes repository history, local profiles, saves, native binaries and downloadable archives. Downloads come from GitHub Releases.

To rehearse locally, extract the checked Browser ZIP into an empty .work/publication/extracted folder, leaving its inner folder intact. With an empty .work/pages, run `node tools/build-site.js v1.8.1 .work/publication/extracted` using the appropriate version, then `node tools/check-site.js`. The latter starts a temporary loopback server and runs Chrome gameplay and save recovery checks under the project URL prefix.
