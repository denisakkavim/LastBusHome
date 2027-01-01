# Play on a phone or tablet

[Open Last Bus Home](https://denisakkavim.github.io/LastBusHome/play/) in a WebGL 2 browser. Touch controls appear automatically. The public game and the local Wi-Fi preview keep separate saves. To bring a preview journey across, export it first and import it on the website using **Settings → Journey files**.

## A five-minute test drive

Start in landscape and choose **New game**. The first tap enables audio. The default on touch is **Economy** with a **30 fps cap**. Change either in Settings. The cap says how often the game aims to draw.

Open **Menu → Controls** while walking or driving. Rest your thumbs where they feel comfortable. **Size** changes the main controls, **Height** moves them up and down, and increasing **Inset** moves both sides towards the centre. The game pauses with the controls visible while you adjust them. Your browser remembers the settings. **Reset** restores the defaults.

**Page suddenly magnified?** Lift both thumbs, then pinch two fingers together on open scenery away from the buttons. At normal size you can drag to look again. Pinching on the map still changes the map scale.

- **Walk and look.** Ease the left stick forward for a careful step. Push to the edge to sprint. Drag open scenery with the other thumb. Try both at once, then pause while moving and check Jo stops.
- **Drive.** Walk towards the red Pixo and tap **Get in**. If it clicks, wait for **Start** and try again. Hold a steering arrow on the left and press the tall **Drive** pedal on the right. Slide your left thumb between the arrows or lift it to straighten up.
- **Stop.** Slide from **Drive** to the shorter **Brake** pedal. Keep holding to stay stopped. Lift and press again to reverse. **Handbrake** is separate. You control when to brake for pedestrians. Hitting one knocks them down without stopping the car.
- **Find Immy.** Get out, tap the radar and pinch the map. Turn the phone upright. Tap **Places → Story → Fast travel** on the narrow layout. Hold **Record** at the marker and choose a reply.
- **Go somewhere familiar.** Search for **Spoons**, **Zeeman** or **SU**. Visit a mint door. Try **Inspect** inside or take a picture with **Menu → Camera**. Swipe to frame, then tap the shutter.
- **Come back.** Try **Pause → Save journey**, reload and choose **Continue**. Try switching apps while holding a control. Check movement and sound when you return.

## Optional local preview for developers

1. Put the Mac and the devices on the same **trusted private Wi-Fi**. Leave the Mac awake with the source folder available.
2. Double-click **Preview Touch.command** in the project folder. On a source copy without the launcher, run `node tools/preview-touch.js` from the project root. Only the host needs Node.
3. Scan the QR code with the phone camera, or type the full Terminal link into Safari or Chrome. Use your normal browser so you can come back to your save. Look for **Preview** and a short build number on the title screen.
4. Keep Terminal open. Refresh the page to pick up saved changes to the game. **Control-C** in Terminal stops serving new pages. The next launch gives you a fresh link.

The link serves the game over local HTTP. Keep it on your own network and out of public screenshots. The preview serves only the launch page and the scripts and styles it names, excluding the test harness. Anyone with the link and network access can play while the preview runs. Nothing is uploaded for review.

**No connection?** Check that both devices can reach each other. Guest networks can block this. If the Mac has multiple connections, run `node tools/preview-touch.js --host PRIVATE_IP` with its Wi-Fi IPv4 address. If the port is busy, stop the other preview or pass `--port 8019`. Use the latest printed address. The tool leaves firewall settings alone.

**No Continue?** Preview saves and photos stay in that browser on that device. Changing the Mac’s address or port changes the browser storage location. A fresh QR code alone doesn’t. Use [journey files](PORTABLE.md) for a portable copy of your progress.

## Send useful feedback

In the local Wi-Fi preview, open **Menu → Test details** during play. Send a screenshot of that card with the device model, browser and what you were trying to do. If something overlaps or disappears, a picture of the problem before opening the menu helps too. If the game never starts, send the title or error screen, leaving out the private address.

The card gives the build, viewport, preset, thumb settings, location, play mode and, after a few seconds of uninterrupted play, a recent rendering sample. It doesn’t measure input latency, heat or how the controls feel. Those are the most useful things to tell us about. There is no automatic reporting.

An iPad mini playtester confirmed the fix for accidental page zoom while driving. We still need feedback from other devices. The [automated tests](../TESTING.md) use Chrome touch emulation on a computer.
