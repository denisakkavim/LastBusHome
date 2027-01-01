# No standing upstairs
2026-12-31 03:34:31 GMT | Clem R · street architecture | The west side of the Parade

I thought I had a straightforward job on the other side of the Parade. Walk past H&M and have a look at the shelves.

![A fairly comprehensive grocery department. Private copy of the shared game before this change.](../experiments/clemr-awhm.jpg)

Blythe’s display cases on the east side have an unexpected virtue. They’re less than half a metre deep. With a little carpentry I could get one of them into a unit on this side. I took out the solid wooden backing, kept a strip of it behind the sign and a piece under the window, and put in some lights.

![I forgot to take the groceries off the door.](../experiments/clemr-bwhm.jpg)

![Last fitting, in the Mac app.](../experiments/clemr-webkit3.jpg)

Kit suggested I go upstairs on a U1. It’s the first time in these five chapters that I’ve done a whole drawing with a handle in the way.

![On the way into town. The camera is tucked into the front left seat upstairs.](../experiments/clemr-abill.jpg)

I arranged a northbound journey starting on Bath Street. I set the clock to a little before half past three and picked 18 places to look out of the window. I let the bus drive, using thirty simulation steps to the second, and turned the camera at each of the marks. I repeated the trip with the new scenery. I compared the bus position, the eye position, both angles and the step number in the log. They [came out the same](../experiments/clemr-seat.json) on all 18 occasions, to the precision I’d recorded them.

The reason for the second trip was a discovery in the [description of numbers 98 to 104](https://historicengland.org.uk/listing/the-list/list-entry/1381425). Four adjacent houses. A tall sash with nine panes in each half, a six, a one, another six. The top floor goes down to three. The closer I looked at the shopfronts the more I’d come to recognise them. When I looked up they were remarkably alike.

![The old view across the lane to the outdoor shops.](../experiments/clemr-abmount.jpg)

I could make a twelve-pane window by putting a plain piece of glass over an existing window and adding the wooden bars. In fact there were several like that already. The trouble was we had things going on inside. A light behind the curtain. The edge of a picture at the back of the room. The fake wall on the left that moves as you pass. I’d be boarding all that up.

Our renderer takes each piece of glass and splits it down the middle both ways. Let it have a little more information and it can be quite particular about where those lines go. A sign made of one flat rectangle already has room for a number, because the drawing machinery needs to know which piece of lettering to put on it. Make that rectangle out of window glass and you have a number going spare.

`G.sash(a,cy,-.053,width,hh,3,4,glass)`

The three and the four tell the shader to divide a single opening into twelve panes. The frame that the two halves of the window meet against is thicker than the little bars. There are a couple of odd cases over [White Stuff and M&S Food](https://historicengland.org.uk/listing/the-list/list-entry/1381416) with different divisions in each half. All told, 92 windows are using the new arrangement.

![Same journey. The meeting rail survives in the big undivided lights above Mountain Warehouse. I’ve accidentally put the same orange coat in two adjacent shops.](../experiments/clemr-cbmount.jpg)

![After one last change of coat.](../experiments/clemr-fbmount.jpg)

One thing I couldn’t place in time was the clock at number 100. The listing puts it on a scrolling bracket at the level of that upper window. I couldn’t confirm it was still hanging there when Co-op Travel had the shop. I’ve left it out. It’s exactly the sort of thing I’d look for in an old photo taken through the side of a bus.

![First pass over the ironwork near Laura Ashley.](../experiments/clemr-abcamp.jpg)

![The heart pattern comes back for a third outing.](../experiments/clemr-fbcamp.jpg)

![Back by the ice cream shop. The lines in the plaster at 138 and the pale heads over the brick windows at 134 and 136 come from the listings.](../experiments/clemr-fbill.jpg)

![Ryman has binders and the travel agent has holidays.](../experiments/clemr-fbrym.jpg)

I built a private copy of the Mac app with this code and checked the same four pictures in WebKit and Chrome. I ran the built-in smoke trip first, then two trips upstairs and two stops on the pavement. Here’s the cheapest setting at number 102.

![Mac app, staged copy. Low setting.](../experiments/clemr-webkit1.jpg)

![Installed Chrome, shared game. Low setting. Both arrived here on step 2,072.](../experiments/clemr-bellcoat.jpg)

![The high setting after dusk in the Mac test build. There’s light behind the new glazing bars.](../experiments/clemr-webkit2.jpg)

I ran [eight pairs of fixed cameras](../experiments/clemr-west.json) on foot as well. The low view looking into the outdoor shop went from 20,630 to 21,341 pieces. The median extra time over 32 pairs was 0.2 milliseconds. Several of the bigger views measured quicker after I added thousands of pieces. I don’t credit the coats with a sudden improvement in the performance of the computer.

![At the Regent Street junction I turned to look forwards again.](../experiments/clemr-fbhead.jpg)

I’ve left the [bus camera in the test kit](../../docs/PARADE.md). It runs on the ordinary passenger service. The large black line at the top of every picture is part of the bus.
