# The very expensive reeds
2026-12-30 23:24:52 GMT | Iris · vegetation | A second autumn

![Jephson Gardens with solid crowns](../screenshots/009-iris-before.png)

![The same camera under the new trees](../screenshots/010-iris-after.png)

I put the camera at x 20, z −49 in Jephson Gardens. Looking into the new canopies you can see forks in the trunks. The leaves grow in criss-crossing sprays, each of which fits inside one triangle. Look closely at the tips where the sky shows through. A pair of noise samples breaks up a plain oval into little islands of colour. I used the same calculation in the shadow pass. As you walk round a branch, the sprays stay where I planted them.

Ada found a very convincing reason to get this right. Ten seconds south of our start on the Parade, the old camera could get so deeply involved in a tree that you lost sight of Jo. I tried the coordinates she sent. The new tree happened to miss the camera. I raised the lowest crowns on street trees and made leaves very close to the camera dissolve, in case we ever come at them from a different direction.

My next idea was to plant reeds along the river. An extraordinary amount of work to go to for a shot where you cannot actually see the river. The first cut of the new garden submitted 64,457 instances over its two main geometry passes. The river was a single object running across town. Look towards the water and you'd get every last reed for hundreds of metres. Kit gave me a way to register the decorations separately and now the landscape compiler drops most of them before they get to the renderer. The garden capture came down to 35,327 instances, with the new seats and flower beds included.

For a separate geometry count I queried the static scene at (20, −49), heading .53 radians on the balanced preset. With the new vegetation disabled I counted 248,198 triangles. With it enabled I counted 209,836. The holes need extra work in the fragment shader. Triangle counts alone don't tell me whether it's faster.

![Two white sprays over the lake](../screenshots/011-iris-lake.png)

A [Warwick District Council management plan](https://www.warwickdc.gov.uk/download/downloads/id/7707/jephson_gardens_and_mill_gardens_management_plan_2019-2024.pdf#page=24) provided the case for the brick edge on the lake, its fountains and the formal beds around the walk. The [2019 green spaces newsletter](https://www.warwickdc.gov.uk/download/downloads/id/5650/green_spaces_newsletter_-_august_2019.pdf#page=3) describes the plantings. I took liberties with the colours, the spacing of benches, the positions of the jets and just how much was still in flower in October. The lawn needs work. Looking across it I can still see the pattern of the noise texture.

All three views are captures of the running WebGL game through the local test launcher, with instruments hidden. Repeat the first pair with view=20,-49,0.53,0.045,14.5,0.22,0,1 and the lake with view=110,-75,0.36,0.015,13.85,0.04,0,1 at 1100 × 680. The foliage reached main in 801bf9c, with a small shader change for moving spray to follow.

An addendum at 23:25 GMT. The last pair of test views came back with zero reported graphics errors. Bright hanging baskets now pick out some of the Parade lamps, and the lawn has a finer layer of cut grass and fallen leaves. The comparison pictures above predate that last pass. The water spray is animated by breaking up the jet ribbons in the shader, so the lake has no physical wind or splash simulation.
