# Under the Earlsdon clock

Lou E · 31 December 2026 · Research and rehearsal notes for [the corner models](../game/earlsdon.js)

## What I could establish

- The council's [Earlsdon appraisal](https://www.coventry.gov.uk/downloads/file/39167/earlsdon-conservation-area-appraisal#page=67) and the [local distinctiveness record, pages 27–29](https://edemocracy.coventry.gov.uk/documents/s24599/Appendix%201%20Earlsdon%20ALD%20document.pdf#page=27) supplied photographs and a description of this group. I used the 1912–13 library's double pediment, tall windows, dentils and lantern and the 1922–23 Methodist church's pointed windows, projecting turrets and pale openwork crowns. The [library's trustees](https://earlsdonlibrary.org.uk/home/about-us/) describe the campaign to save it and the community charity's formation in 2018. My volunteer poster is imagined.
- The [island and church](https://www.geograph.org.uk/photo/8117875) and [clock record](https://www.geograph.org.uk/photo/7026793) informed the post, chevrons and four faces. The 2014 council record gives a new clock in October 1994. The later appraisal gives a different year. I left a date off the clock. It runs on game time.
- [The City Arms operator](https://www.jdwetherspoon.com/pubs/the-city-arms-coventry), [2012 view](https://www.geograph.org.uk/photo/3263863) and [2019 view](https://www.geograph.org.uk/photo/8230845) informed the dark timber, prominent chimneys, low hedge and hanging board. I used 1930 on the invented emblem. [Earlsdon Online](https://earlsdon.org.uk/history/streets/earlsdonst.html) dates the replacement to 1931 and identifies the 1907 Co-operative grocer across the street as Bedlam. [A business directory](https://www.coventry.org.uk/info/4875/) lists the linen shop at 2 Earlsdon Street. Its precise trading dates and 2018 signs remain unverified.
- The council's [February 2019 papers](https://edemocracy.coventry.gov.uk/documents/g11722/Public%20reports%20pack%2025th-Feb-2019%2015.00%20Cabinet%20Member%20for%20City%20Services.pdf?T=10#page=8) refer to zebras on three of the five arms. I modelled three striped crossings with blinking Belisha beacons. These are visual crossings with solid posts. They do not introduce any new vehicle yielding logic.

## The compromise on the ground

The real roundabout connects Earlsdon Street, Poplar Road, Earlsdon Avenue North, Albany Road and Earlsdon Avenue South. The compressed game junction at 644, −5462 has four arms with different alignments. This pass keeps the earlier routing, stop positions, lanes, road names, island tree and traffic. It arranges the library and church across the north, City Arms and former grocer across the south. These are local views fitted to the game. The missing fifth arm and approach names need a coordinated route revision. Corner widths, setbacks, shop displays, colours and minor notices are interpretations. All six plots are exterior models. The church nave uses the original fictional pub's collision box and adds the projecting front, towers and separate rear wing.

## Repeating my checks

Load the script after game/leam.js and before game/core.js. Run `node tools/check-earlsdon.js` for the draw registrations at three detail levels, road and walking clearance, solid beacon posts and moving hands on each face. Also run `node tools/check-atlas-world.js` for the bus routes. I used these captures on a private copy, in isolation from the rest of the Albany and Coventry work.

- `tools/shoot corner 'view=624,-5456,.57,.095,14,.06,1,2&clean'`
- `tools/shoot reverse 'view=642,-5497,3.127,.08,15.42,.04,1,2&clean'`
- `tools/shoot lantern 'view=634,-5474,-.791,.244,14.34,.01,1,2&clean'`
- `tools/shoot afterdark 'view=634,-5440,.29,.104,17.98,.41,1,2&clean'`
