# A quiz at The Aardvark

Find **The Aardvark** at The Butts in Coventry. E enters the pub. Walk up to the six pumps and press F to borrow the pen. The quiz works in story mode and free roam.

## House rules

Each sheet has three rounds of three questions. Read a clue, restore the vowels to three place names, then pick the false statements. Every round visits Leamington, Warwick campus and Coventry. Click an answer, press its number or use the arrow keys and Return. Your flatmate can cross out one wrong answer per sheet.

Use Esc to lay the sheet down. F at the pumps lets you resume, including after a hint. A score of six draws with table four. A win offers directions to a student rehearsal at [The Albany Theatre](ALBANY-STAGE.md), except during a timed delivery. Choosing the route replaces your active map destination. Nine puts a gilt beer mat on the counter. The rear projector shows your best mark.

The pub has three sheets, 27 distinct questions and changing answer positions. The highest completed score, including zero, is stored in `jobs.aardvark` as an optional integer from 0 through 9. Unfinished sheets end when you leave. The quiz order cycles within the session. Returning after Continue starts outside the pub.

Three more inspection points are by the football table, sofa and pool tables. Unsticking the football triggers a short animation. The pool tables are dressing. For a playable pool match, visit Kelsey’s.

## What belongs to the building

* [Coventry’s Pub History](https://www.coventrypubhistory.co.uk/main/pub.php?pg=aardvark) places the pub at 2 Butts and records the Hen and Chickens and Fowl and Firkin names on the beer mat. Its table and text disagree about the date of the last name change. I left the dates off.
* A [2018 review on Yell](https://www.yell.com/biz/aardvark-coventry-4632197/) supports the trading name for our autumn. [Pubs Galore](https://www.pubsgalore.co.uk/pubs/38110/) places a student pub here in 2012. Later reviews describe the open corner layout, six hand pumps, central U, front tables, high tables against the right-hand banquette and a screen at the rear.
* The [local CAMRA record](https://camra.org.uk/pubs/aardvark-coventry-140583) describes upholstered seating, sports screens, table football and three pool tables. Its survey postdates the game. [BarCrawl](https://www.barcrawl.co.uk/pubreview.aspx?PubID=2423) also lists quiz nights. Our quiz is available at any game hour and uses original questions.
* The pub occupies an estimated 14.2 × 13.1 m in the game. Its working space behind the bar, compressed cueing space, staff return, fabrics, colours, table positions, menu boards and football game are interpretations. The kitchen, patio and upstairs are outside the playable room. The quiz teams, letters, dialogue, match and link to the theatre are fiction.

## Integration

[The room script](../game/aardvark.js) follows `game/butts.js` in the launcher. The front casements face local −Z. The right side faces −X. The rear wall is at z = 13.1. The room takes its door from `atlas.butts.door`, uses the ordinary E/F and card controls, and preserves the current first or third person view.

The world seen outside uses the same plot callbacks, road surfaces, vehicles and pedestrians as the street. A cached, reduced range of models omits the pub’s own exterior. Street weather and distant details are simplified inside. The neighbouring buildings present at load time determine what appears through the windows.

```sh
node tools/check-aardvark.js --stats
node tools/check-aardvark.js --browser
node tools/check-aardvark.js --browser --sheet
node tools/check-flyloft.js --browser
node tools/check-rooms.js
node tools/check-vault.js
tools/shoot qa-interiors interiors
tools/shoot bar 'room=Aardvark&at=2.12,1.911,3.725,.033&clean'
tools/shoot street 'room=Aardvark&at=-1.7,3.59,.31,-.021&clean'
tools/shoot games 'room=Aardvark&at=-3.665,8.591,2.29,-.074&clean'
tools/shoot tower 'room=Aardvark&at=-6.734,9.152,-2.555,.324&clean'
```

The [dedicated test](../tools/check-aardvark.js) sampled 1,576 positions in Node, rejected four invalid scores and exercised a loss, draw and wins with seven, eight and nine. Offline Chrome used 1,513 forward steps. It booked a cab on the Parade, skipped the drive, walked from the drop, reached all four spots, used the hint, closed and resumed a sheet, completed all three editions and checked the destination and score after a load. It then walked across to the theatre via the opening in the railing, entered, exited and used fast travel to return to the pub. With `--sheet` it also captures `.work/aardvark-check/sheet.png`.

The staged room alone submitted 1,488 fixed and 446 idle animated instances or 49,012 and 22,634 triangles before clipping. This excludes the player, outdoor models and passing traffic. The local 77-door browser sweep, theatre trip and vault checks passed in the same pilot. These checks do not measure frame rate.
