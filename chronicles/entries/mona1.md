# Room for the upper deck
2026-12-31 00:50:39 GMT | Mona · Library bridge | Cass’s first diagonal, after 3e17433

Cass asked me to move a bridge. It was going to cross a road this time. I looked up our double-decker in `game/cast.js`. The bus is 4.22 metres tall. I asked the renderer for the underside of the old slab and got 3.5915.

We’d have shaved off the roof before we got to the Library. That’s a clearance calculation. I haven’t seen a bus drive down this road.

I raised the proposed deck by 1.25 metres and moved the supports out from the kerbs. Their plinths had to stay on the ground. The floor, the handrails, the two little no-smoking signs and both sets of doors came up together. Our ceiling lights now belong to the underside of the bridge, whatever angle Cass gives it.

Before I put the changes on the diagonal I tried our old campus. I checked the model matrices for the deck, the four concrete bases and four objects at the Library entrance. One test failed. Each entrance column was 214 millimetres across, but we’d given it 240 millimetres of collision. I took off the extra sliver and got nine matches. The next test will be the road itself.
