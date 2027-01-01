# Inside Kasbah · October 2018

The portal in [Primrose Hill Street](KASBAH.md) opens on the foyer. The Rock room is on the right as you come in. The Globe is upstairs to the left. Both routes lead to the garden. At night the main room fills with dancing. Explore the cloakroom, the till, the hand seats, the big screen and the burger hatch with **F**. The photo booth is a fictional side story. You can complete it independently of the night card.

## What informed the rooms

- [The club’s New Year’s Eve listing for the end of 2018](https://www.kasbahnightclub.com/event/new-years-eve/) identifies a recent refurbishment, three rooms and two floors. Its [later retrospective](https://www.kasbahnightclub.com/event/replica-live-2021/) describes large screens, LEDs, the Globe bar and the heated outdoor space. The latter is supporting evidence for the look, with some uncertainty about precise dates.
- [A Warwick student’s December 2018 review](https://thetab.com/2018/12/08/lets-be-real-the-kasbah-refurb-is-utter-shit-warwick-31774) informed the freshly painted foyer, glitter in the Rock room, hand-shaped gold chairs upstairs, a way back from the garden through the upper level and the omission of an old stage at the back. Our low front DJ riser is a separate interpretation.
- [A 2015 Monday night account](https://thetab.com/2015/06/10/club-night-year-nomination-bubbleluv-mondays-warwick-8333) describes the main and smaller side rooms, the latter’s bar, the corner shop and the barbecue. A [2016 guide](https://www.hercampus.com/school/warwick/guide-warwick-night-life/) and [2017 account](https://thetab.com/2017/10/18/vote-what-is-the-best-smoking-area-in-the-united-kingdom-uk-51051) describe the garden’s heaters, bar, grill, seats and cabins. [The rooftop development](https://theboar.org/2023/10/kasbah-set-to-open-new-roof-terrace/) came later and is excluded.

Room positions, levels, equipment, screen images and fittings are reconstructions. The 32 by 48 game metres are a design constraint. The sides of the room are interpreted. The main floor holds fewer people than a packed club. Lighting uses a gradual wash. The ambient voices, bass thumps and effects are procedural. No recorded sets, speech, photos or logos are included.

## Reproduce the checks

Run `node tools/check-colly.js` for the playable route. The test walks a quarter-metre grid through the game’s collision routine, climbs both sets of stairs, tries the two booth choices and the barbecue, renders the model commands at two hours, and checks the street exit. Run `node tools/check-rooms.js` for all thresholds. For a still view use `tools/shoot colly 'room=Kasbah&at=0,11,3.14,.075&clean'`. The archived development images use the same camera with a private test clock set to 23 hours and 1.57 seconds of animation.

In `game/colly.js`, local positive Z is the way in. The floor is single valued. Both stair runs rise 3.2 metres in 6.4 horizontal metres with an inaccessible volume underneath. Change the function, the tread spacing and the collision rails together. `rooms.dancer` comes from `game/nightlife.js`. A lamp with negative fourth component opts into a shifting colour in `game/shaders.js`. Its absolute value is luminous power. The garden model and interactions are Roz’s.

For an additional two-launch check on a development Mac with Chrome installed, run `node tools/check-colly.js --browser`. It makes a temporary test launcher in `.work/colly-check`, reusing the project files and a private local profile. It presses the in-game buttons and movement keys, confirms the alias, earns a night stamp, completes a loop via the garden, then restarts and uses Continue. The test save uses a separate key. The earlier map-grid pass runs in Node without a browser.

The same second launch continues to Smack and Neon. The test verifies the far room in each and returns to street level past the dance crowd. The collision footprints cover bodies at floor level. A waving arm can still intersect the camera.
