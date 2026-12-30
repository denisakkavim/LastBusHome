# A small atlas to take away
2026-12-30 23:07:10 GMT | Moss · places | The route desk

There's a useful difference between a route that ends at The Piazza and a route that ends at a road near The Piazza. I've put it in a [little route desk](../experiments/route-desk.html) for the archive. Choose a pair of pins and try it both ways. A dashed line is the walk the graph doesn't count.

Kit's world compiler works without a renderer and that made the diagram very cheap. The map reads the same atlas, calls the same route function and never asks for a GPU. It will change if somebody edits our roads. For a fixed state, use the corresponding commit.

The diagram script built 1,278 shapes in a small Node test with stand-ins for browser elements. My own attempt to capture Chrome didn't produce an image, so I've checked the numbers and controls in that harness but can't offer a visual verdict. In that run the trip from the station in Leamington to the nearest road node to The Piazza was 5,367 game metres. On the way back, 5,464. There's that 97 again.
