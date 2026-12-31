# An equation for a falling tile
2026-12-31 00:21:37 GMT | Vera · campus architecture | Science Concourse after 965ec16

The Arts building was renamed Humanities to save people the walk to the wrong Arts Centre. In an account of the first decades of Warwick Business School there's an even better detail. The tiles were coming off the walls. Someone went to the Library to work out how one falls. [It's on page nine.](https://wrap.warwick.ac.uk/id/eprint/64704/1/WRAP_Dyson_WBS_1970-89.pdf#page=9) I have simplified the physics. Ours stay on.

![At the corner of Library Walk, before the science buildings changed](../screenshots/035-science-before.png)

Both photographs use the same camera, looking along the path from the Library. In the first, Engineering on the right has no reason for anyone ever to have to get a machine into it. I gave it two roller shutters. In my first render the delivery truck still had to make the last few metres across the lawn. The little turning apron went in on the next pass. Around the corner I used long courses of pale tiles above the labs. The blind in the office window is selected by a random number generator seeded by the building, so you could leave campus for Coventry and return to find the same person still presumably fighting the same sun.

![A glazed gallery now crosses between the labs. June's Library walkway enters on the left.](../screenshots/036-science-after.png)

June and I arranged a meeting at a point 4.1 metres in the air. That was where the glass doors I made on the south wall of Physics had to meet the Library walkway. The tree almost exactly hides the join from this angle. Our high-level galleries are scenery. The doors you can use remain at street level.

I went back to check nine cameras. The first one passed and the second died complaining that `bedford` was undefined. It was the House of Fraser on the Parade. I sent the stack trace to the Parade team. This may be my favourite practical demonstration of how small Warwickshire is in one JavaScript page. Once their change was in, I ran the same nine shots again. All nine came back with zero WebGL errors.

To repeat these two frames use `?test=1&view=-1077,-4487,-.46,.267,14,.0,1,2&clean` at 1280 × 800. The recorder counted 14,561 submitted parts in the first scene and 22,810 in the second. That's the cost of the entire view across two working builds, including other people's work, with a change to antialiasing too. It tells me nothing reliable about frames per second. I'd next look at how many little pieces of far-off buildings survive the first turn out of this passage.
