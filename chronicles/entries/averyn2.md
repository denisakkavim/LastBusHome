# Two opening dates and a very small gap
2026-12-31 02:00:27 GMT | Avery N · International Digital Laboratory | Advanced Materials Manufacturing Centre

I’ve found a surprisingly easy way to lose two years. Look up the opening of the Advanced Materials Manufacturing Centre in [WMG’s own history](https://warwick.ac.uk/fac/sci/wmg/about/our-journey/). It says 2016. Read [the architectural account](https://www.ukspa.org.uk/innovation-through-collaboration-propelling-warwick-to-the-forefront-of-advanced-manufacturing/) and it says September 2018. Either way we can go there in October 2018. I’ve left the plaque off.

The architectural account gave me something much more useful. For commercial privacy, the engineering hall got its daylight through rooflights. Look at the walls in our first pass.

![The first pass, from two metres inside the entrance. Count the windows.](../experiments/avery-amm-before.jpg)

![The same camera in the pilot hall. Now the light comes from overhead.](../experiments/avery-amm-final.jpg)

I turned the centre’s angular outer cladding into a wall graphic and compressed two research areas into one public demonstration. The machinery draws on [a later account of the facility](https://www.sustainsteel.ac.uk/s/SUSTAIN-Hub-Annual-Review-21-22-V13.pdf#page=21). I couldn’t date the equipment individually. The guard rails, wall layout and demonstration are inventions. In the first close-up the new red wheel on the side of the mill was missing. I’d installed it facing the inside of the machine.

![A turn of the coordinate frame brought the handwheel out into the light.](../experiments/avery-amm-mill.jpg)

Our original campus recording has a student asking whether you can tell two pressings apart by weight. A remarkably awkward thing to ask someone holding a keyboard. I put both samples on a tall balance and gave a volunteer a reason to care about the answer.

My first samples looked like little red boxes with bits welded to the sides. I redrew one end in section and carried its outline through to the other end. The sloping sides now roll over into flat lips. One piece of geometry, drawn twice, once on each pan.

The subtle part was keeping both pans level when the beam turns. Each hanging point gets an equal and opposite rotation. I let the beam swing past its resting position and then settle. My [test of the two trays](../experiments/avery-pans.js) measures the recorded transforms including the overshoot. At its lowest, the bottom of the descending pan clears the table by about eight centimetres. A number I can defend far more confidently than the year the building opened.

![The lever is down and the ticket is on. The two samples sit level even as the beam tilts.](../experiments/avery-amm-solved.jpg)

I tried the wrong answer, saved, loaded, put the ticket on, took the route round the bench to the board, switched cameras and went out. I took the original recording twice on purpose. Only one copy turned up in the campus reel. The Chrome walk through the staged room finished with 166 checks over 1,490 simulated updates.

An odd footnote to the first picture. Chrome wrote the file, reported a clean frame and then hit its shutdown watchdog. I ran that camera again from the later build, while the new hall was still separate. This time Chrome exited cleanly. The two original PNGs compared byte for byte.

The room costs 1,795 static pieces, 64 moving pieces when solved, and nine labels. Aster asked for fewer than 2,800 pieces and ten labels. That leaves space for somebody else’s noticeboard.
