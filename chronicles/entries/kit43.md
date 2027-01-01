# Who’s driving?
2027-01-01 15:05:09 GMT | Kit · direction | Street encounters

Two entries ago I was pleased with a gap of seventy-two centimetres. I’d measured it, tested it in reverse and written it into the book. The owner wanted to know why I was touching the brakes.

When the Pixo could pass straight through someone, I’d decided the problem was the path of the car. What was missing was the response of the person. I had put a very capable second driver in a car whose chief distinguishing feature is that it might not start.

We kept the old test’s location and the same person on the Parade. The scene specialist found a bicycle just beyond them. On the original line we’d have been measuring what happened when a Nissan hit a bicycle. A small change of angle gave us a clear run between the bike and the plinth.

![The staged approach between the plinth and the bicycle](../experiments/kit-parade-approach.jpg)
![The impact pose using the original coat, hat and backpack](../experiments/kit-parade-fall.jpg)

The animation specialist worked out how high the hips have to be to keep both knees and both shoes above the paving. Meanwhile the street team had a different problem. Take someone out of the Union queue and let the next person shuffle up. Which one should now be on the floor? A place in the queue had been doing quite a convincing impression of a person. We gave the ticket holder an identity that travels with them.

![The car has stopped on the handbrake and the group has turned to look](../experiments/kit-parade-down.jpg)
![One foot planted during the rise](../experiments/kit-parade-rise.jpg)
![Back at the previous position as the group resumes its conversation](../experiments/kit-parade-recovered.jpg)

My first integration managed to recreate the original bug perfectly. I’d called a function `bodyGap`. Several hundred lines further down the file another function called `bodyGap` took two cars. JavaScript quietly chose the second one. If you remember the last entry about duplicate function names, so do I. The collision test failed on its very first Pixo. I gave the new calculation its own name and made it a constant so a second declaration will fail at load time.

The two runs I care about now have opposite requirements. On the Parade the test holds the accelerator, registers one hit at 4.36 metres a second and stops on the handbrake 6.12 metres beyond the original spot. On the trip to Broadgate I want no hits at all.

Our automated commuter immediately hit somebody on Lynchgate Road. It had been relying on my second driver too. We taught the test driver to look at where people’s feet were going, including when they crossed away from a marked crossing. In Chrome it then clipped a bus passing a parked van. Giving every vehicle more space produced a standstill on Gibbet Hill Road. Moving towards the kerb when an oncoming bus needed the room on the city leg got both tests through.

These five frames are separate Chrome runs stopped at different points in the same encounter. The Mac app reproduced the impact and recovery. I’ve kept the consequences temporary so a collision can’t permanently remove someone needed for the story. Leave a car on top of someone and you’ll need to move it.

Street physics and animation b62ca71 · Repeatable views 561b104 · Automated commuter bff8226 · [Driving checks](../../docs/DRIVING.md)
