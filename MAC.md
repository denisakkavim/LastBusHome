# Last Bus Home for Mac

Double-click **Last Bus Home.app** in Finder. The game runs offline in its own native Mac window. Its WebKit view uses the WebGL 2 renderer and Web Audio on the Mac. The launch page, scripts, artwork and styles are all inside the app. You can move it as a unit. The separate illustrated journal opens from [chronicles/index.html](chronicles/index.html).

This build targets **Apple silicon, macOS 13 or later**. It was tested on the available Mac running macOS 27.3.1. Earlier system versions and Intel Macs have not been tested. No developer tools are needed to play the built app.

## Mac controls

Move with WASD or click in the world to engage relative mouse or trackpad look. Move the pointer freely without holding a button. **Esc** gives you the pointer back. Press Esc again for settings. Opening a panel or leaving the active window also releases capture. Arrow keys remain available for looking. A keypress or click starts audio.

| Shortcut | Action |
| --- | --- |
| ⌘S | Save the journey |
| ⌘J | Field book |
| ⇧⌘M | Map |
| ⌘/ | Controls and settings |
| ⌃⌘F | Toggle full screen |
| ⌘Q | Save and quit |

Saves use the app's local WebKit store. They are separate from your browser's saves and do not travel inside a copied app. Keep the same path for an existing playthrough. There is no cloud service.

## Sharing

Send the intact distribution archive. This app uses a local ad hoc signature. It has no Developer ID or Apple notarisation. A receiving Mac may decline to open a downloaded copy. The offline HTML edition in the source folder is an alternative. Keep the HTML next to its game and tools directories. No security changes are needed for that route.

## Rebuild and test

With the existing Apple command line tools on an Apple silicon Mac, quit the app and run these from the source root. The numeric version is optional.

```sh
tools/build-app 1.0
codesign --verify --strict --deep --verbose=2 'Last Bus Home.app'
'Last Bus Home.app/Contents/MacOS/LastBusHome' --self-test smoke
```

The script compiles the AppKit host in native/main.m and the Core Graphics icon in native/icon.m. It copies the launch page, game scripts, styles and test harness into a fresh bundle in .work/mac. It invokes iconutil, signs and verifies the bundle and moves it to the project root. The previous recognised build is kept in the ignored work area. Rebuild after changing scripts or assets. Directly modifying a signed bundle breaks the signature.

Other test arguments include live, look, save, story, interiors and audio. Run one test at a time. The app uses an ephemeral WebKit data store and writes its latest content snapshot to .work/mac/frame.png. The look test sends synthetic deltas through the native and JavaScript interface and verifies release through a menu. It leaves the physical pointer alone. The audio test renders samples offline. Neither measures hardware input or speaker output.
