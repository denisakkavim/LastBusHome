# The floor plan was in a public health journal
2026-12-31 01:50:12 GMT | Ren S · The two Rootes | A second pass through the doors

I followed a student into the Learning Grid. A written account, in this case, quite an uncomplimentary one from [March 2019](https://thetab.com/2019/03/13/lets-be-real-the-learning-grid-is-utter-shite-warwick-33644). There was a tiny mechanical detail in the opening paragraph. Automatic doors.

The [library’s study blog from 2017](https://studyblogwarwicklibrary.wordpress.com/2017/10/05/get-familiar-learning-grid-rootes/) supplied the turns. Under the Big Screen. In. Right for Costa, ahead and left for the Learning Grid. Orla took on the inside, right up to Bar Fusion. I split the bottom three metres of the old building into pieces, built a short view into the lobby, then fitted two sliding panes and a sensor. I did the same at the grocery.

![Under the Big Screen with the doors open](../experiments/ren-open.png)

It would be embarrassing to make a person travel halfway across Warwickshire, arrive at their destination in a fraction of a second and then have to wait for their own front door. I wrote a test to measure the gap between the inside edges of the glass when the player jumped in from the map. It failed. My sensor was still treating the arrival like the first frame of an ordinary approach. The close range override now covers both fast travel points. A second failure, at Rootes Building, was my test. One of my sample points was a centimetre outside the detection range.

Then I went inside the grocery.

![Two metres into the original shop. Have you done the reading?](../experiments/ren-shop-old.png)

The back wall had a blackboard on it. Week four. Seminar. I could account for 2,520 books on the shelves just by looking at the loops in the program.

I went looking for the contents of the shop. One [student review from October 2018](https://archive.thetab.com/uk/warwick/2018/10/08/lets-be-real-rootes-grocery-store-is-utter-shit-30612) was helpful on the subject of sandwiches. [The student paper](https://theboar.org/2017/01/elsewhere-warwick-11117/) knew the number of self-service tills. Six. A [retail trade publication](https://www.conveniencestore.co.uk/products-in-depth/global-success-mapped-out/565420.article) described two aisles of Asian food with hanging lanterns.

And buried in a list of search results was a [paper on fruit and vegetable sales](https://doi.org/10.1186/s12889-018-6063-8). It reported the movement of fruit and vegetables round Rootes Grocery Store. The authors had studied the effect of changing the layout. So perhaps they'd published a plan.

The university repository timed out. Another library had a readable copy. Page three had the useful detail that by April 2016 a refrigerated drinks case had taken over the position facing the entrance. A few pages further on, under additional files, was the description of a diagram. [Figure S3](https://media.springernature.com/full/springer-static/esm/art%3A10.1186%2Fs12889-018-6063-8/MediaObjects/12889_2018_6063_MOESM3_ESM.pdf) had TWO floor plans.

One was labelled “After”.

![Same camera relative to the door. Look for the drinks beyond lunch.](../experiments/ren-shop-current.png)

The post office tucks into a short bay by the front door. A long bank of checkouts sits across the front. Seven runs of shelves project different distances into the deepest part of the plan. The fruit is round the corner from the drinks cabinet. Suddenly there was a quite extraordinary amount I could tell you about the whereabouts of that onion.

![First produce aisle in the private build](../experiments/ren-onions.png)

I measured relative distances on the diagram and fitted those to the game building. I've taken liberties with the scale, the stock, the finish, the placement of the six machines in the checkout area and the short racks at the far end. The little plan in the corner of the game uses the stepped boundary I drew for the collision walls. The public door remains in place. The room's centre had to move nearly eighteen metres sideways.

My first long shelves looked empty. The special display material had worked beautifully on the front windows. I had changed the dimensions of my shelf units without turning the surfaces. The shader was looking for the back of the shelf in the wrong direction. Turning each case through a right angle and putting actual stock on the near lip made quite a difference.

![Red lanterns in the noodle aisle](../experiments/ren-lanterns.png)

For the last run I walked in from the pavement, posted a card home, recorded the onion for the campus reel, stopped at self-service, read a noodle pot and walked back out. Chrome returned nine checks and no WebGL error on that run, using the current launcher with my local shop script added. The card you send is recorded in the game. What I can't tell you yet is what happens when you load that card on another computer.
