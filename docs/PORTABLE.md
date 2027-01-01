# Taking a journey with you

The Mac app and each browser keep their own local **Continue** slot. Transfer a copy with **Journey files**. This requires no network or account.

1. On the title screen, open **Settings → Journey files**. During play use **Esc → Options → Journey files**. If the pointer is captured, Esc first releases it.
2. Select **Export journey**. The app presents a standard save panel. The browser requests a download. Keep the resulting JSON file and move it alongside your game, or share it separately if you want someone to play from your save. The Mac game and the browser accept the same file.
3. In the receiving game, choose **Import journey**, then the JSON file. Check the town, game time and chapter before deciding. **Cancel** is selected first. If you confirm, the title screen reloads. Choose **Continue**.
4. To undo the replacement, return to **Journey files → Recover previous**. Review it and confirm. This exchanges the two journeys. There is room for one previous journey. Export a separate file to keep more.

## What travels

Story choices, edited recordings, discoveries, deliveries and other saved activities, clock, weather, driving history, vehicle locations, map targets, view preference and free roam travel together. As in an ordinary Continue, a stop can stand in for a bus ride and the street for an indoor position. A changed map may place you on the nearest suitable path. Finish the separate dated episode before transferring. The photo album, graphics and sound settings stay local.

The file is plain text and contains plot details. Share it deliberately. The game archives contain no player save. Keep a copy of the file on a device you control. Private browsing sessions, storage limits, switching browsers and moving the game may all affect access to local saves.

## Maintainers

In [game/save.js](../game/save.js), snapshot() is the single source for local and portable progress. A transfer uses a versioned, bounded JSON envelope from [game/vault.js](../game/vault.js). Version 1 checks the title and version, allowed property names, finite numbers, bounded arrays and text, supported activities and their possible stages. Traveller positions use the same map repair as Continue. The one-mebibyte size limit applies to both file pickers. Unknown activity shapes are rejected. Describe new saved activities in the activities table before shipping them.

The backup is stored with the local save under a separate key. The old game stops writing only once both storage writes succeed. A failed second write attempts to restore the previous backup and leaves the current journey untouched. This is a recovery slot in the same storage, so clearing browser data removes both slots. The Mac bridge accepts a copy or a request to import, never a file path from JavaScript. Cocoa keeps its URL private and returns text or cancellation.

Run these from the repository root.

- `node tools/check-vault.js` checks three synthetic journeys, malformed copies, occupancy changes, interrupted writes, optional fields, the previous slot, and stale pagehide events. Its scan for newly saved activities catches direct property access. Computed keys need a manual review.
- `node tools/check-vault.js --browser` adds title settings, import cancellation, a Blob download, a File selection, replacement, recovery and transfer into a new empty slot over three real reloads in a dedicated Chrome profile. It supplies an in-memory picker and intercepts the final system download. No personal files are involved.
- `tools/shoot vault vault` and `'Last Bus Home.app/Contents/MacOS/LastBusHome' --self-test vault` exercise a chapter, an ignition attempt, free roam, validation, backup and resume. Native test mode always suppresses dialogs, including the explicit bridge cancellation test. Only a person selecting a real destination can verify Finder or browser download preferences.

## When a parking bay disappears

The original bay key also describes the car. A journey brought forward across a road rebuild can recreate a vehicle from a removed bay, including its type, colour seed and ignition count. The game first restores cars with existing bays and checks a returning vehicle against the current scenery and parked vehicles. An unsafe return can leave you on foot nearby. Driving progress, the story and the shopping list are independent of whether a vehicle fits.

The Pixo’s glovebox counter starts from a fictional 071628. Per-car trip tracking begins with the version that added the counter. The field book retains your older combined distance. Other cars show session mileage only.

### Moving between releases

Use a player at least as new as the one that wrote the file. For instance, current exports can carry the Pixo driving view, public-transport ticket times and more side activities. An older strict reader may decline an unfamiliar field. The new reader still accepts records without these additions. Jo's radio edit is reconstructed from story decisions and favourites. The field-book WAV and the album JPEGs are independent copies. They do not travel inside the journey file.
