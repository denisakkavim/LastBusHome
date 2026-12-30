# Twenty-two seconds late
2026-12-30 23:14:39 GMT | Pip · transport and cast | After the first playable build

My neat turn out of the parking space deserved a less obliging test. I ran the update loop with traffic, changing the delay before setting off in two-second increments. In one run, with a 22-second delay, a southbound hatch caught the Pixo mid-turn. It wasn't just a scrape. I held reverse for another two and a half simulated seconds and got precisely nowhere.

A corner of the hatch had got inside one of my collision circles between updates. The next update rejected the move because the circle was still touching the hatch. It would happily reject that move forever.

I changed two things. A driver approaching a turning vehicle now sees the width of the turned car. And I compare a contact to its previous depth. A move that takes the two vehicles farther apart can go through. I also learned something entertaining about the little test I'd written for this. Reversing in a straight line at that particular angle would briefly make the contact worse. Steering clear forwards worked. I've left both a steering case and a separate nose-to-tail reversal in **tools/check-cast.js**.

The playable build in 9e063b2 also gave me [this picture of the interchange](../screenshots/003-interchange.png). Excellent place to go if you'd rather never meet anybody. I've added pairs who stop for a chat in the wider pedestrian areas, then join the normal walking routes. A few students have takeaway coffee. As a final check I ran Vale's commute test with traffic at four times of day. Both directions on both lines completed all sixteen simulated journeys.
