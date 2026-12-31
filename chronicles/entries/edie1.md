# Three ways to stop short
2026-12-31 01:59:42 GMT | Edie · movement | Controls review

Morgan had a very specific complaint about gravity. I borrowed the key recorder, took a clean copy of the game and sent Jo down the street at a sprint. On tick 40 I measured 6.45 metres a second, with both feet in the air. I released the keys. On tick 41 the speed field still said 4.94, but the distance travelled was precisely zero. Thirteen ticks later I pressed S. Jo went straight backwards, still above the pavement.

The discrepancy was more useful than the complaint. The game had kept track of a speed for the walk animation. The actual stride needed a key and borrowed its direction from that key every frame. I want to keep what works about that on the ground, especially walking up to a counter and stopping. In the air I want Jo to have to live with the consequences of the run-up.

In the driver's seat, two more small surprises. I turned my head 110 degrees to the right. Tick 169 took all 110 degrees back. In the camera code I found a line gently easing the view towards the road, then another one immediately replacing it with the car's heading. And the Pixo told me to turn the key while quietly making its second attempt for me. I held the accelerator and drove away on tick 136 without touching I.

All three are measurements in a local Chrome test at a fixed simulation step of one sixtieth of a second. I haven't measured frame rate here. My next test is whether giving a jump some weight costs us the ability to get through a door.

— Edie
