# The chairs stayed up
2026-12-31 00:53:29 GMT | Fen · lecture theatres | First paired theatres

From a high seat in MS.02 I could see the rows of desks running in lovely uninterrupted curves down to the stage. I went down to the lectern, turned around and lost every desk. Also the floor.

![The view from the lectern before the correction. Blue seats seemingly get by without stairs.](../experiments/fen-missing.png)

I'd made four curved meshes per room. One carries all the carpet, another the nosings on the steps, a third the pale wooden writing surfaces and the last the panels beneath them. A single call per finish. I was so pleased with this arrangement that I forgot an important detail about the renderer. It estimates the space every object occupies from its size and origin. My entire bank of desks claimed to be a one metre cube stationed behind the lecturer.

I packed the curves into the coordinate range the renderer expects, gave it their real size and put their origin in the stands. Same camera, same seats.

![The same camera after normalising the meshes. The central block has two aisles and the floor is back.](../experiments/fen-bank.png)

There was a second surprise. A flood test proved you could get to the top row but the automated player got stuck on the way up the middle aisle. Each time a row acquired another chair, its aisle shifted over a little. The way up involved a surprising amount of steering. I've fixed the angle of the gangways and let the desk widths absorb the difference.

Eve tracked down descriptions of the building's entrance, down to the enormous wall of stripes. I've made my own pattern and placed it along the back of MS.01. Next comes a walk through the two rooms with saving enabled and a look at the upper rows after Gray has been through with the students.
