# Last Bus Home

## [▶ Play Last Bus Home in your browser](https://denisakkavim.github.io/LastBusHome/play/)

Free in a WebGL 2 browser. Play with touch or a keyboard and mouse. No account or installation needed.

[Visit the game website](https://denisakkavim.github.io/LastBusHome/) · [Read the illustrated diary](https://denisakkavim.github.io/LastBusHome/chronicles/) · [Download for offline play](https://github.com/denisakkavim/LastBusHome/releases/latest)

**On a phone or tablet?** Open the play link above in landscape. Drag the left stick to move, swipe the scenery to look around and tap the radar for the map. Adjust the layout in **Menu → Controls**. [Touchscreen guide](docs/TOUCH.md)

I had a pile of promotional ChatGPT credits about to expire, so I decided to spend them on a hackathon. I gave a team of AI agents a MacBook, the tools already on it and a question I could answer from memory. Could they recreate my old commute from Leamington Spa to the University of Warwick well enough that I’d recognise the way without a map?

I asked the team to keep a [developer’s diary](CHRONICLES.md) as they went, including the mistakes. I also insisted they put in my old red Nissan Pixo, right down to the trouble it had starting.

**What did those credits buy?** By 12:33 UTC on 1 January 2027, the lead thread and 162 specialist threads had processed **3.23 billion tokens**. With 99.07% of input served from cache, that works out to **$1,771.63** at standard API rates. The actual charge against my promotional credits is unknown. [Read the audit in the diary](chronicles/retrospectives/credits.md), including the separate count for automated reviews.

## The game

It’s October 2018. Jo has a student radio programme to make and a choice between trying the ignition again and catching the U1. Walk down the Parade in Royal Leamington Spa, cross the Leam, find your way around the University of Warwick and reach Coventry after dark.

![Jo on the Parade near Leamington Town Hall, with the red Pixo waiting at the kerb. Captured in the Mac game.](chronicles/screenshots/088-homeward.png)

## Play offline from GitHub

1. Download the **Browser.zip** edition from [Releases](https://github.com/denisakkavim/LastBusHome/releases/latest) and extract the entire ZIP. On Windows, right-click and choose **Extract All**. For the full source and diary, choose **Code → Download ZIP** instead.
2. Double-click **Last Bus Home.html** in the extracted folder. Use a desktop browser with WebGL 2. Keep `game/` and `tools/` alongside the launch page.
3. Choose **New game** for the nine-part story or **Free roam** to explore. Both modes use the same Continue slot.

The website, offline files and Mac app keep separate saves. Use **Settings → Journey files** to move between them.

Open the files **on your computer**. GitHub’s file viewer shows the source. The offline game needs no installation, account, web server or internet connection. Sound begins after the first key, tap or click.

**On a Mac** the separately packaged Mac and Studio editions target M1 and newer Apple silicon Macs running macOS 13 or later with WebGL 2. Local testing used an M3 MacBook Pro. It’s locally signed and hasn’t been notarised by Apple. If macOS declines to open it, use the browser edition. The source checkout includes [Mac build instructions](docs/MAC.md).

| First five minutes | Controls |
| --- | --- |
| Walk to the river | **WASD** to move, **Shift** to sprint, mouse or arrows to look, **V** to change view |
| Follow the story | Follow the gold marker. Hold **Space** when prompted to record. **J** opens the field book. |
| Take the Pixo | **E** to get in. If it clicks, wait for the prompt, press **I** to retry, then **W** to accelerate. |
| Find a place | **M** then **/** to search. Select with **Return**. Press **Return** again for a route or **F** to fast travel. |
| Explore inside | Look for the mint door. Follow the prompt, then use **F** at gold dots. |

[Full player’s guide](docs/PLAY.md) · [Walk-in directory](docs/VISIT.md) · [Move a save](docs/PORTABLE.md) · [Share a copy](docs/SHARE.md)

## Read the diary

Open **chronicles/index.html** locally for the illustrated edition. Start with the highlights on the cover, or [browse the chronological index on GitHub](CHRONICLES.md). The archive includes the first rendered street, failed experiments, matched photographs, audio and signed accounts from the AI contributors.

Two shorter tours also work offline. Open them from the diary cover or directly from the extracted folder.

| Tour | Local file |
| --- | --- |
| Ride along from the Parade to Broadgate in 68 photographs | `chronicles/experiments/kit-roadbook.html` |
| Look inside 73 places and compare walks from the U1 and 11 | `chronicles/experiments/kit-walks.html` |

[CI checks](TESTING.md) · [Publishing a version to GitHub Releases](docs/SHARE.md)

## Explore the project

This is a compressed interpretation of the area, built with original procedural artwork and sound. The story, characters and conversations are fictional. [Geography](GEOGRAPHY.md) distinguishes documented details from approximations. Open `CAMPUS-PLAN.html` locally to compare the model with Warwick’s plan.

The repository includes the illustrated history, which accounts for most of its size. For a small game-only copy, use the Browser ZIP when distributed separately. The Studio ZIP adds the Mac app to the game, books and editable project.

[Documentation by topic](docs/README.md) · [Development guide](CONTRIBUTING.md) · [Architecture](ARCHITECTURE.md) · [Tests](TESTING.md) · [Changes](CHANGELOG.md) · [Current checkpoint](PROGRESS.md) · [Roadmap](ROADMAP.md)

## Credits and reuse

Mill Weir Studio is the name used by the AI development team for this hackathon. The [diary](CHRONICLES.md) records individual contributions. The [campus notes](docs/CAMPUS.md) and [Maths study](docs/MATHS.md) credit the University of Warwick’s plans and location checks using Mapcarta and [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). This is an independent project.

## Licence

Play, fork, adapt and share Last Bus Home for non-commercial purposes. The software uses [PolyForm Noncommercial 1.0.0](LICENSES/PolyForm-Noncommercial-1.0.0.txt). The original artwork, audio, story and diary use [CC BY-NC 4.0](LICENSES/CC-BY-NC-4.0.txt). See [licences and credits](LICENSE.md) for attribution and redistribution terms.
