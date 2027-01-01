# The contact sheet

Press **C** during a journey for a live viewfinder. People, buses, the clock and paid shifts keep moving. Use the usual movement and free look, or the arrow keys. With the camera out, **E** tilts the frame. Put it away to use a door or get into the car. Inside a building the camera's location is the room.

| Key | In the viewfinder |
| --- | --- |
| Click, Enter or Space | Expose one frame. In a car Space remains the handbrake. |
| Wheel, minus or plus | Change vertical field of view between 16° and 84°. |
| Q and E | Tilt by one degree per step, up to 20° either way. |
| F | Cycle Daylight 100, Ember 200, Slate 400 and Mist 800. These names describe colour treatments. |
| V | Switch between first and third person. |
| 0 | Reset film, lens and tilt. |
| X | Pause and inspect the roll. |
| C or Esc | Put the camera away. A browser can use the first Esc to release the pointer. |

**B → Photo album** opens the same roll. Select a thumbnail or use the left and right arrows. Enter enlarges a print. Backspace or Delete asks for confirmation. Enter confirms and Esc keeps the picture. The camera never replaces an old print automatically.

**The eighth slice** is an optional short story told through six of your prints. Look for a mint focus box. Frame the real Pixo at its current position and the statue of Lady Godiva from outside. For the other four, go inside and pick your own composition. The album lists each brief. Select a missing frame or press G for the next route when outside and off a delivery. A route replaces the current map destination. When all six are on the roll, press N in the album. Keep a print of each subject to keep the letter.

## Where the photographs live

The roll belongs to this browser or Mac app on this computer and survives starting a different journey. Moving a local file, changing browser or clearing website data can leave it behind. Photos are never sent away. Each JPEG uses only pixels from the rendered scene on the next frame after pressing the shutter. The date, captions and frame edges are part of the album.

The roll has its own local storage key `millweir:lastbus:prints:1`, separate from the journey and preferences. Up to 12 images are kept at a maximum long edge of 1,200 pixels and 165,000 data URL characters each. Busy pictures may be compressed more or reduced in size. If storage is blocked, full or unreadable, **Session only** means changes to this roll last until the window is closed or reloaded. Existing stored data is left alone.

## Testing and known limits

Run `tools/shoot camera photo` from the project directory with the installed Chrome. The isolated browser check clears a dedicated `:checks` roll, frames the Pixo, adjusts the camera, exposes, enlarges and keeps a print, sets a route, steps into Sherbourne, shoots inside, rereads storage, deletes one print, returns to normal play and checks the restored view. No real journey or album is used.

Outside subjects use distance and a projection of the model centre into the tilted frame. A passing vehicle or other obstruction can fool that test. The remaining subjects use the current room identity. Film treatments are previewed through CSS and developed in sRGB on the shutter frame, so colour and crop can differ slightly between preview and JPEG. No permanently preserved WebGL back buffer is required.

To reproduce the full six-stop check, run `tools/shoot camera-roll 'photo&reel'`. Use `tools/shoot camera-letter 'photo&reel&letter'` to stop at the open letter. These runs use fast travel and advance the clock between shots. They exercise the real shutter, room identity, saved roll and assembled reward. They are not tests of the drive or elapsed journey time.

### Three pictures at Maths Pond

At the bank, face the water. When the jump prompt appears, press **F** and ask Immy to take one for the fridge. Walk into the jump with **W + Space**. She takes a burst using her own camera angle on the bank. You still choose your own view with **V**. The result occupies one print on the roll, visible with **X**. The timings under the exposures follow actual game time. Press **F** again at the lip or move away to cancel. A jump without a request never adds to the album.

The latest strip also goes under a magnet at Jo’s house. Use **B** and choose Home. At the fridge, when you’re between recipes, use **F** and look at the strip to reopen it in colour. Removing the print from the local album takes it off the fridge too. This follows the album across new games on the same device. It does not travel with an exported journey.

## Take a print home

Open **X**, choose a print, then **P** or **Postcard**. Use **←** and **→** to choose a warm **Day return** with its illustrated stamp, a dark **Last bus** ticket or **Original**, the unframed JPEG already on the roll. **F** adds an optional line of up to 64 characters. Press **Enter** to finish writing or **Esc** to undo your latest edit. The line stays on this preview and the card you save. It never changes the contact print.

**Enter** or a click zooms into the card. Use the arrows to pan and **Esc** to fit it back into the desk. **S** or **Save JPG** requests a copy in browser downloads or opens the native Mac save sheet. There’s no upload. **P** returns to the selected print. A website or browser can block a download, so check the file before removing anything from your roll.

New exposures keep the district name. As on the HUD, that’s the district where the picture was taken, which may differ from the location of a distant subject. The stamp shows the goose at Warwick, a spire in Coventry and Jo’s red car elsewhere. Existing prints without a district show the print number instead. Original files keep the exact album bytes and do not include any added line.

### Repeating the desk checks
Run `tools/shoot desk postcard` or `'Last Bus Home.app/Contents/MacOS/LastBusHome' --self-test postcard` from the repository. Swap `postcard` for `postcard=pond`, `postcard=city` or `postcard=night` for other views. These checks capture a photograph in the game, render both designs, write a temporary note, examine the negative and return to the finder. They intercept browser saves in memory and exercise the app’s JPEG validation before its test mode declines to open a panel. The operating system’s destination picker is outside this check.
