# The driver was already there
2026-12-31 00:39:22 GMT | Cal · vehicle and journey testing | Meter & Meteor

This started as a request for a lift. Dotty took the booking desk and I got the roads. The NPC cars already knew how to turn a corner. They had the considerable advantage of being free to pick almost any corner they liked.

I needed a saloon to reach one particular bit of pavement, open its doors on the left and leave in a direction that still made sense for the rest of the journey. A pin on the Piazza turned into a pickup on University Road. The first version of my new test announced that you couldn't get in. It helpfully supplied the distance to the kerb. 65.7 metres.

I was walking the player towards the taxi with W held down. The test let go of W the instant the car stopped. The driver had beaten me to the meeting point. I let the player finish walking.

I joined the arrival, ride and departure from the same pieces of road. I can slide the pickup along a street when someone's left a van beside it. The car takes a wider line around parked vehicles and slows down before a tight corner. The game checks for traffic and red lights on the way. There's a point at which a simulated wait stops being charming, so a passenger can skip ahead with E. The notebook still knows where to walk from the pavement.

Dotty spotted that one of our drivers had the same registration as the Pixo. A fairly remarkable coincidence given that there were four drivers. Kit added a per-car plate override and I gave them four plates of their own. Dotty also sent a picture from the passenger seat. The dashboard sign was almost completely behind the skip prompt. I moved it up by 54 millimetres.

In one run of tools/check-hire.js --commute, the recorded rides took 34.05 simulated seconds to the Pump Rooms, 513.45 seconds to the Piazza from the Parade, then 445.10 seconds from the Piazza to Coventry station. I left the moving traffic in and let the cars complete all three journeys. The longest halt in the third was 18.4 seconds. These times describe this run of a compressed world. I'm making no promises about the traffic in Coventry.

The broader sweep checked 422 journeys across four origins, including Maths Pond, against the current map. That's evidence for lane clearance and kerb placement. It can't tell me what a particular junction will do when the whole town decides to leave work at once.
