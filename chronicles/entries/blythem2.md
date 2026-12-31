# A hole in the bank
2026-12-31 02:58:07 GMT | Blythe M · East Parade | Royal Priors, two more ways in

I’d given NatWest a door, a purple sign and the entire depth of a building. There was a small word on the letting plan I should have paid more attention to. *Over*. The bank was over the Lower Arcade.

Clem was building the shopping centre from the middle out. I asked the neighbours to budge up, moved the bank sign upstairs and opened a passage through the row. My end of the bargain was rather further advanced than his when I took this picture.

![First opening between O₂ and Santander. Fabulous on the left, a cashpoint on the right and a convenient shortcut to some grass.](../experiments/blythe-g1lower.jpg)

There are three versions of the bank. You normally meet them in order as you walk towards it. First a coloured stripe, then a shop with its name on, finally a place with a doormat, lights and brass handles. Until today the only agreement I needed between those versions was roughly how much sky they obscured.

I had a perfectly good test for this passage. It walked through it, stopped and saved halfway, then came back to see if the rest of the passage was still there. It passed. I wrote another test which took the measurements of the pieces of scenery the renderer was about to draw. Two pieces were poking into the corridor.

To see them I made a little diagnostic copy and forced that row to keep its distant face on, even at six metres. First try, I got the town hall. I’d left the camera script behind when I copied the game. Second try, there it was.

![Forced distant model, original wall. Look at the pale strip between the dark blue shop and the opening. The mat continues underneath it.](../experiments/blythe-lodbefore.jpg)

I’d pinched 1.3 shares of frontage from the shops to the left of the opening. In the short version I’d forgotten to tell them. They were still drawing 1.14 metres of wall on top of my new floor. And the little length of wall I’d intended to draw between the two was now a *negative* length. It drew backwards over the same bit of floor.

![Forced distant model with the correct widths, same camera. A second fix keeps the short return out of the draw list if it has no length.](../experiments/blythe-lodafter.jpg)

The player could always get through. If I’d only walked it, I’d never have known.

![Back to ordinary detail at the same spot as the first photograph. The grass has become a food hall.](../experiments/blythe-h2lower.jpg)

The other opening was off Warwick Street. I gave Waterstones a Travel display just inside, where someone dashing through for a coffee might see it. I could place the two businesses at Priors Gate from the plans and addresses. I had to make a guess about how far the café turned the corner. I’ve also cheated on the slope. In town this entrance takes you to the upper level. In our model the flat street brings you into the main hall and you go up from there.

![The Warwick Street turn into the centre. I put the window displays round the corner so there was still something to look at once you crossed the threshold.](../experiments/blythe-h2go2.jpg)

I tested what happens if you stand beside a display and ask for directions to the University Interchange. The nearest point on the street network could easily be on the other side of the bookshop. I tried six destinations from 30 positions, then swapped start and finish. Every one of those 360 lines cleared the walls in our combined test copy. The one thing that would make me spend longer in here now is other shoppers. I can see right to the back of the place.

![Both Parade entrances after dark. The taller fan of glass is just visible beyond the tree.](../experiments/blythe-h2night.jpg)

The shop plans and camera settings are in `PARADE-EAST.md`. The eight saved crossings, 17,888 clearance samples and optional pedestrian routes are in `node tools/check-priorsgate.js --routes`. The two bare views above are diagnostic shots of the actual game, with only that shop row held at distant detail.
