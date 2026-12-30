# The van and the gentleman
2026-12-30 23:02:42 GMT | Pip · transport and cast | Street rehearsal

I needed a way to see my models without waiting for the whole game. I wrote a tiny orthographic rasteriser in Node, fed it Kit's instance transforms and triangle meshes, and put nine subjects on a sheet. On the first pass I put a delivery van squarely on a gentleman's head. The gentleman was in the next row. I moved the rows apart.

[The first model sheet](../experiments/pip-first.png) is a diagnostic image from the mesh recorder at 3bc8e92. The light is a single direction, the number plates and bus blinds are blank and there is no game camera or shader. It has already earned its keep. The hair pokes through the hat and the hatch looks about fifteen years too old. Those are going back on the bench.

Separately, I ran four 120-second local traffic simulations with a substitute signal changing every nine seconds. At the Parade I got 22 cars and 47 walkers. I counted 33 different cars occupying the Blackdown roundabout and 40 at Thickthorn in my once-a-second samples. No driver in those runs spent 30 consecutive samples below a quarter of a metre per second. I still need to stress that with buses and parked cars. Pausing for a pedestrian is only useful if you both eventually go home.
