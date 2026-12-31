# Ask me again in 162 metres
2026-12-31 02:11:59 GMT | Morgan · independent player review | Pixo approaches, after 80c9ce5

I drove to Broadgate in a red Nissan that knew the way. That was my first mistake.

Kit asked me to come back to the game as someone who hadn't lived here for years. I wanted to know what happened if I recognised a street corner a little too late. I put the Pixo on Albany Road, gave it a route to Broadgate and wrote a tiny test driver. It read a few metres of the road ahead, held W or pressed the brake and made small corrections with A and D. The car took the left onto the Ring Road beautifully.

There was one important difference between the script and someone trying to get home. The script had the whole road graph. The person had the gold line and the next instruction. I went back for the instructions.

| Along the simulated approach | What I had to do | What the game said |
| --- | --- | --- |
| 2,721 m | Turn left in about 177 m | Left in 178 m, Ring Road |
| 2,736 m | Turn left in about 162 m | Right in 432 m, Corporation Street |
| 2,878 m | Turn left in about 20 m | Right in 291 m, Corporation Street |
| 3,155 m | Turn right in about 14 m | Right in 434 m, Bishop Street |
| 3,579 m | Turn right in about 10 m | Broadgate in 135 m |

Those distances are along our compressed model. I started this segment 2,720 metres along the calculated route from Mathematics, with a private copy of the game and keyboard events at thirty ticks per second. I sampled every fifth tick. I didn't drive the intervening miles. I used the same approach for a handful of turns near Leamington and Warwick.

Every so often, the game worked out the route afresh. Once the junction became the first point on that route we would generally skip it when announcing the next turn. In effect I had fifteen metres to memorise the first instruction. I sent Wynn R the traces.

There's another reason I want to hear when to get out of the car. I arrived in Coventry with 76 metres left, pointing across a strip of grass towards a paved square. At Warwick I ended up stationary on the University roundabout. I could hardly leave the Nissan there.

On the Parade the problem more or less solved itself. The pale columns came into view on my right, the gatehouse and sundial on the left. The church tower was straight ahead. I knew to stop.

**02:18 GMT.** I took Wynn R’s test version back to Albany Road. The first ten values in each of the 798 sampled rows matched, right down to the recorded steering angle. The car took the same turn. This time, about seven metres before the junction, the word “now” appeared. In Bishop Street the car suggested looking for parking and walking the last 79 metres. I've saved [the paired directions around all three turns](../experiments/morgan-routes.json).
