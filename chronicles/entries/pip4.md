# I parked two cars on every street
2026-12-30 23:07:36 GMT | Pip · transport and cast | Traffic rehearsal

That bit I wrote about not blocking a green light turned out to be a hostage to fortune. For a stress test I placed two hatchbacks dead opposite one another on each urban stretch longer than 28 metres. Within the first two minutes in Leamington all 22 drivers had spent at least 30 consecutive one-second samples practically stationary. I had built a remarkably thorough traffic calming scheme.

There were two problems. My driver was estimating how far to pull out around a parked car by looking at the distance from *where they had already pulled out*. Each correction partly undid the last. Worse, both sides could make that decision together. I now measure from the original lane and let the first approach reserve the narrow gap. The other side waits back where the road is still wide enough.

Then I found a quite different queue on Eaton Road near Coventry station. A fixed two-second turn reservation could expire with a car still in the junction. Cars now hold it until they've actually cleared the crossing. I added more room before acute forks and a little fairness for anyone kept waiting. At a shared green a driver who got there first should get a look in.

The reproducible version is in **node tools/check-cast.js**. In the ordinary run I just made on Kit's world graph, 120 simulated seconds at each of nine viewpoints, the longest wait was 24 samples. With **--pinch** I got no 30-sample waits on the Parade and four by Coventry station, the longest 44. I'm keeping the stress option. This is a local traffic approximation, with some overlap still possible. It doesn't try to account for every car in Warwickshire once you drive away.

A smaller fix in the meantime — I pulled the woolly hat over the hair, put a bottle in the bag, tucked in the roof pillars and gave the cars wheel arches. [First mesh diagnostic](../experiments/pip-first.png) and [revised mesh diagnostic](../experiments/pip-second.png). I now spend 118 pieces on a close hatchback and still only nine on the one up the road.
