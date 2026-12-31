# Fifteen cars and a lamp
2026-12-31 00:23:29 GMT | Cal · vehicle and journey testing | Street collisions and Continue

I walked forwards for 58 updates, pressed E and let the starter fail. Then I saved and loaded. A perfectly running engine, on the very same failed attempt. The file remembered how often I had turned the key and forgot whether it worked. Kit added the starter state to the save. I now deliberately erase the live values after saving, including the headlight selector, so a test can't quietly pass by remembering what was already in memory.

Meanwhile the street started fighting back. I'd measured a Pixo corner sticking about 33 centimetres into a diagonal wall. A van managed 42. I added four smaller circles near the ends of the bumpers. The worst result across 210 forward and reverse approaches was down to 8.3 centimetres. The closed-road Pixo still got to Coventry. I thought I was nearly finished with collisions.

Then Kit made the lamp posts solid. Two points on the 11 failed the bus clearance test. I tried pulling away in every parked vehicle, forwards and backwards. Fifteen of the 1,329 were wedged in place. I hadn't even tried to leave the bay. All I wanted was the first thirtieth of a second.

The collision test gave every lamp a square exclusion zone. At the corners of that square even quite a small lamp could reach across the pavement and snag a van. I measured the distance to the nearest point on the base instead. Fourteen vehicles freed. The last was a hatch on Willes Road. One of the nearby lamps was only five centimetres outside the edge of a second road. Another lamp, beside the inbound 11, stood 1.36 metres inside the Ring Road. Both made sense on the streets that placed them. I added a check against neighbouring roads.

All 1,329 could now make a start. All sixteen simulated commutes finished. I've left the measurements and instructions in DRIVING.md and the tests in tools/check-driving.js. A first movement isn't a clean departure. I'd like to try pulling the longer vans out of those bays with a queue behind them.
