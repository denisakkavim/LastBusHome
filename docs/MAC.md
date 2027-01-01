# Last Bus Home for Mac

Extract **Last Bus Home 1.8 - Mac.zip** or **Last Bus Home 1.8 - Studio.zip** and double-click **Last Bus Home.app** in Finder. The game runs offline in its own native Mac window. Its WebKit view uses the WebGL 2 renderer and Web Audio on the Mac. The launch page, scripts, artwork and styles are all inside the app.

The Studio edition also includes the [illustrated journal](../chronicles/index.html) and [browser player](../Last%20Bus%20Home.html). In a fresh Git checkout, open either HTML file directly. You can build the app from source as described below.

This build targets **Apple silicon, macOS 13 or later**. It was tested on the available Mac running macOS 27.3.1. Earlier system versions and Intel Macs have not been tested. No developer tools are needed to play the built app.

## Which Macs can run it?

The app uses a single standard `arm64` executable. Both the macOS deployment target and the bundle minimum are 13.0. There is no M3 check or M3-specific CPU target. M1 and newer Apple silicon Macs on macOS 13 or later are intended targets. The player needs WebGL 2 in the system WebKit. macOS 11 and 12 and Intel Macs are outside the native target.

The local test machine is the M3 MacBook Pro with 16 GB of memory. We have not tested every chip, memory size, display resolution or system WebKit version. On a slower machine, try the lowest graphics setting, adaptive resolution and the 30 fps cap. See [performance measurements](PERFORMANCE.md) for the distinction between background submissions and displayed frames.

The local signature verifies the bundle’s integrity. It does not identify a registered developer. [Apple’s download checks](https://support.apple.com/en-us/102445) can prevent a downloaded app from opening. Use the Browser ZIP if that happens.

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

The app and each browser have separate saves. The app uses local WebKit storage. Move the app as a unit and [export your journey](PORTABLE.md) before changing its location. Copying the app alone leaves your save behind.

## Sharing

Send the intact [distribution archive](SHARE.md). This app uses a local ad hoc signature. It has no Developer ID or Apple notarisation. A receiving Mac may decline to open a copied app. In that case, open **Last Bus Home.html** from Studio or the separate Browser ZIP with the `game` and `tools` folders alongside it. No security changes are needed for that route.

## Rebuild and test

With the existing Apple command line tools on an Apple silicon Mac, quit the app and run these from the source root. This example rebuilds 1.8. Give a changed build a fresh numeric version so its release files have distinct names.

```sh
tools/build-app 1.8
codesign --verify --strict --deep --verbose=2 'Last Bus Home.app'
'Last Bus Home.app/Contents/MacOS/LastBusHome' --self-test smoke
```

The script compiles the AppKit host in native/main.m and the Core Graphics icon in native/icon.m. It copies the launch page, game scripts, styles and test harness into a fresh bundle in .work/mac. It invokes iconutil, signs and verifies the bundle and moves it to the project root. The previous recognised build is kept in the ignored work area. Rebuild after changing scripts or assets. Directly modifying a signed bundle breaks the signature.

Other test arguments include live, look, save, story, interiors and audio. Run one test at a time. In self-test mode the app uses a temporary WebKit store and writes its latest content snapshot to `.work/mac/frame.png`. The look test sends synthetic deltas through the native and JavaScript interface and verifies release through a menu. It leaves the physical pointer alone. The audio test renders samples offline. Neither measures hardware input or speaker output.
